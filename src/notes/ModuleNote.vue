<script setup lang="ts">
/** The reader's own note on a module, saved as they type. */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { hasMath } from './math'
import NoteText from './NoteText.vue'
import { highlightsOf, moduleNotes, saved, setModuleNote } from './store'

const props = defineProps<{ module: string }>()
const SAVE_MS = 500

const text = ref('')
const pending = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
const count = computed(() => highlightsOf(props.module).length)

function flush() {
  clearTimeout(timer)
  if (pending.value) setModuleNote(props.module, text.value.trim())
  pending.value = false
}
function onInput(value: string) {
  text.value = value
  pending.value = true
  clearTimeout(timer)
  timer = setTimeout(flush, SAVE_MS)
}

watch(
  () => props.module,
  (_, old) => {
    if (old) {
      clearTimeout(timer)
      if (pending.value) setModuleNote(old, text.value.trim())
      pending.value = false
    }
    text.value = moduleNotes.value[props.module]?.text ?? ''
  },
  { immediate: true },
)
// Another tab, or an import, changed the note.
watch(
  () => moduleNotes.value[props.module]?.text,
  (t) => {
    if (!pending.value) text.value = t ?? ''
  },
)
// Closing the tab right after typing.
onMounted(() => window.addEventListener('pagehide', flush))
onBeforeUnmount(() => {
  window.removeEventListener('pagehide', flush)
  flush()
})
</script>

<template>
  <section class="module-note" aria-labelledby="module-note-title">
    <h2 id="module-note-title" class="aside-title">Your notes</h2>
    <textarea
      :value="text"
      rows="3"
      maxlength="20000"
      placeholder="In your own words: what should you remember from this module?"
      aria-labelledby="module-note-title"
      @input="onInput(($event.target as HTMLTextAreaElement).value)"
      @blur="flush"
    ></textarea>
    <p v-if="hasMath(text)" class="note-preview"><NoteText :text="text" /></p>
    <p class="module-note-meta muted">
      <span v-if="!saved">Your browser is not saving notes; export them from the Notes page.</span>
      <span v-else>Saved in this browser.</span>
      Write formulas between dollar signs: <code>$x^2$</code>.
      Select any passage to highlight it or comment on it.
      <RouterLink v-if="count" to="/notes">{{ count }} highlight{{ count === 1 ? '' : 's' }} in this module →</RouterLink>
    </p>
  </section>
</template>
