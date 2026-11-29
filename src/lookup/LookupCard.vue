<script setup lang="ts">
/**
 * The dictionary entry of a selected term, from Wiktionary. On wide screens it opens next to the selection; on
 * narrow screens it is a sheet at the bottom, like the comment sheet. Escape, a tap outside
 * or the close button dismiss it.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { type Lookup, lookUp, searchPageUrl } from './dictionary'

const props = defineProps<{
  term: string
  /** The subject's and domain's titles; senses that use their words come first. */
  context: string[]
  /** The selection's box in viewport coordinates. */
  anchor: { left: number; right: number; top: number; bottom: number }
}>()
const emit = defineEmits<{ close: [] }>()

/** Below this width the card becomes a bottom sheet. */
const SHEET_MAX = 640
const CARD_WIDTH = 352
const CARD_ROOM = 280
const GUTTER = 16

/** Results of this session, so that looking a word up again is instant. */
const cache = new Map<string, Promise<Lookup>>()

const result = ref<Lookup | null>(null)
const failed = ref(false)
const cardEl = ref<HTMLElement | null>(null)
const sheet = ref(window.innerWidth < SHEET_MAX)
let controller: AbortController | undefined

const position = computed(() => {
  if (sheet.value) return {}
  const width = Math.min(CARD_WIDTH, window.innerWidth - 2 * GUTTER)
  const centre = (props.anchor.left + props.anchor.right) / 2
  const left = Math.min(Math.max(centre - width / 2, GUTTER), window.innerWidth - width - GUTTER)
  const above = props.anchor.bottom + CARD_ROOM > window.innerHeight && props.anchor.top > CARD_ROOM
  const top = window.scrollY + (above ? props.anchor.top - 10 : props.anchor.bottom + 10)
  return {
    left: `${left + window.scrollX}px`,
    top: `${top}px`,
    width: `${width}px`,
    transform: above ? 'translateY(-100%)' : undefined,
  }
})

async function load() {
  controller?.abort()
  controller = new AbortController()
  result.value = null
  failed.value = false
  const key = `${props.term}|${props.context.join()}`
  let pending = cache.get(key)
  if (!pending) {
    pending = lookUp(props.term, props.context, fetch, controller.signal)
    cache.set(key, pending)
  }
  try {
    result.value = await pending
  } catch (error) {
    cache.delete(key)
    if ((error as Error).name !== 'AbortError') failed.value = true
  }
}

function onPointerDown(event: PointerEvent) {
  if (cardEl.value && !cardEl.value.contains(event.target as Node)) emit('close')
}
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}
function onResize() {
  sheet.value = window.innerWidth < SHEET_MAX
}

watch(() => [props.term, ...props.context].join('|'), load, { immediate: true })
onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
  void nextTick(() => cardEl.value?.focus({ preventScroll: true }))
})
onBeforeUnmount(() => {
  controller?.abort()
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <Teleport to="body">
    <div
      ref="cardEl"
      class="lookup-card"
      :class="{ sheet }"
      :style="position"
      role="dialog"
      :aria-label="`Dictionary: ${term}`"
      tabindex="-1"
    >
      <div class="lookup-head">
        <p class="aside-title">Dictionary</p>
        <button type="button" class="lookup-close" aria-label="Close" @click="emit('close')">×</button>
      </div>
      <div class="lookup-body" aria-live="polite">
        <p v-if="failed" class="lookup-note">
          Wiktionary could not be reached.
          <button type="button" class="lookup-retry" @click="load">Try again</button>
        </p>
        <p v-else-if="!result" class="lookup-note">Looking up “{{ term }}”…</p>
        <template v-else-if="result.kind === 'entry'">
          <section v-for="entry in [result.entry, result.lemma].filter((e) => e !== null)" :key="entry.word" class="lookup-entry">
            <h3 class="lookup-title">{{ entry.word }}</h3>
            <template v-for="g in entry.groups" :key="g.partOfSpeech">
              <p class="lookup-pos">{{ g.partOfSpeech }}</p>
              <ol class="lookup-senses">
                <li v-for="(sense, i) in g.senses" :key="i">{{ sense }}</li>
              </ol>
            </template>
          </section>
        </template>
        <p v-else class="lookup-note">“{{ term }}” is not in the dictionary.</p>
      </div>
      <div class="lookup-links">
        <a v-if="result" :href="result.kind === 'entry' ? result.entry.url : result.url" target="_blank" rel="noopener noreferrer">
          {{ result.kind === 'entry' ? 'Open in Wiktionary' : 'Search Wiktionary' }}
        </a>
        <a v-else-if="failed" :href="searchPageUrl(term)" target="_blank" rel="noopener noreferrer">Search Wiktionary</a>
      </div>
    </div>
  </Teleport>
</template>
