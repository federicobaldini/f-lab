<script setup lang="ts">
/**
 * Marks every occurrence of a word in a module (opened from the index page with ?find=)
 * and steps through them. Starts at the first occurrence after the linked section.
 */
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { mapText, rangeAt } from '@/notes/anchoring'
import { matchesIn, queryPattern } from './text'

const props = defineProps<{ root: HTMLElement | null; query: string; anchor: string | null }>()
const emit = defineEmits<{ close: [] }>()

const hits = ref<Range[]>([])
const current = ref(0)
const registry = () => ('highlights' in CSS ? CSS.highlights : null)
const label = computed(() => (hits.value.length ? `${current.value + 1} / ${hits.value.length}` : 'not found'))

function paint() {
  const reg = registry()
  if (!reg) return
  if (hits.value.length) reg.set('find', new Highlight(...hits.value))
  else reg.delete('find')
  const range = hits.value[current.value]
  if (range) reg.set('find-current', new Highlight(range))
  else reg.delete('find-current')
}

function show(i: number) {
  const n = hits.value.length
  if (!n) return
  current.value = ((i % n) + n) % n
  const range = hits.value[current.value]!
  range.startContainer.parentElement?.closest('details:not([open])')?.setAttribute('open', '')
  paint()
  const rect = range.getBoundingClientRect()
  window.scrollTo({ top: window.scrollY + rect.top - window.innerHeight / 3, behavior: 'smooth' })
}

function search() {
  const pattern = queryPattern(props.query)
  if (!props.root || !pattern) {
    hits.value = []
    paint()
    return
  }
  const map = mapText(props.root)
  hits.value = matchesIn(map.text, pattern).flatMap(([a, b]) => rangeAt(map, a, b) ?? [])
  const target = props.anchor ? document.getElementById(props.anchor) : null
  const first = target
    ? hits.value.findIndex((r) => target.compareDocumentPosition(r.startContainer) & Node.DOCUMENT_POSITION_FOLLOWING || target.contains(r.startContainer))
    : 0
  show(Math.max(0, first))
}

watch(
  () => [props.root, props.query, props.anchor] as const,
  async () => {
    await nextTick()
    search()
  },
  { immediate: true, flush: 'post' },
)

onBeforeUnmount(() => {
  registry()?.delete('find')
  registry()?.delete('find-current')
})
</script>

<template>
  <Teleport to="body">
    <div class="find-bar" role="search" aria-label="Occurrences in this module">
      <span class="find-query">“{{ query }}”</span>
      <span class="find-count" aria-live="polite">{{ label }}</span>
      <button type="button" :disabled="hits.length < 2" aria-label="Previous occurrence" @click="show(current - 1)">‹</button>
      <button type="button" :disabled="hits.length < 2" aria-label="Next occurrence" @click="show(current + 1)">›</button>
      <button type="button" aria-label="Stop showing occurrences" @click="emit('close')">×</button>
    </div>
  </Teleport>
</template>
