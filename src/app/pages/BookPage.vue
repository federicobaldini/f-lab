<script setup lang="ts">
/**
 * Choose modules and print them as one LaTeX book. The order is computed from the prerequisite graph,
 * and the PDF is typeset in the browser (src/book/build.ts).
 */
import { computed, onBeforeUnmount, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { type BookPart, readingOrder, withPrerequisites } from '@/book/order'
import { countNotes } from '@/notes/model'
import { allNotes } from '@/notes/store'
import { DOMAINS, type DomainId, moduleById, modules, type SubjectEntry, subjectById, subjects } from '@/registry'

document.title = 'Book · f-lab'

const isWritten = (id: string) => moduleById.get(id)!.status !== 'planned'
const written = (s: SubjectEntry) => s.modules.filter((m) => isWritten(m.id))
const domains = (Object.keys(DOMAINS) as DomainId[])
  .map((id) => ({ id, title: DOMAINS[id].title, subjects: subjects.filter((s) => s.domain === id && written(s).length) }))
  .filter((d) => d.subjects.length)
const everything = modules.filter((m) => isWritten(m.id)).map((m) => m.id)

const selected = ref(new Set<string>())
const addPrerequisites = ref(true)
const title = ref('')
const withFigures = ref(true)
/** Off at first: a book may be meant for someone else. */
const withNotes = ref(false)

function toggle(ids: string[], on: boolean) {
  const next = new Set(selected.value)
  for (const id of ids) if (on) next.add(id)
    else next.delete(id)
  selected.value = next
}
const checked = (event: Event) => (event.target as HTMLInputElement).checked
const ids = (s: SubjectEntry) => written(s).map((m) => m.id)
const count = (s: SubjectEntry) => ids(s).filter((id) => selected.value.has(id)).length

const chosen = computed(() => (addPrerequisites.value ? withPrerequisites(selected.value, modules) : selected.value))
const parts = computed(() => {
  let chapter = 0
  return readingOrder(chosen.value, modules).map((p: BookPart) => ({
    ...p,
    title: subjectById.get(p.subject)!.title,
    chapters: p.modules.map((id) => ({ id, number: ++chapter, title: moduleById.get(id)!.title, added: !selected.value.has(id) })),
  }))
})
const noteCount = computed(() => countNotes(allNotes.value, chosen.value))
const added = computed(() => chosen.value.size - selected.value.size)
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

const status = ref('')
const error = ref('')
const pdf = ref<{ url: string; name: string } | null>(null)
const job = ref<AbortController | null>(null)

function clearPdf() {
  if (pdf.value) URL.revokeObjectURL(pdf.value.url)
  pdf.value = null
}

async function build() {
  const controller = (job.value = new AbortController())
  clearPdf()
  error.value = ''
  status.value = 'Starting'
  try {
    const { buildPdf, defaultTitle } = await import('@/book/build')
    const blob = await buildPdf({
      parts: parts.value,
      title: title.value,
      figures: withFigures.value,
      notes: withNotes.value && noteCount.value ? allNotes.value : null,
      signal: controller.signal,
      progress: (message) => (status.value = message),
    })
    const name = (title.value.trim() || defaultTitle(parts.value)).replace(/[\\/:*?"<>|]+/g, ' ').trim()
    pdf.value = { url: URL.createObjectURL(blob), name: `${name || 'book'}.pdf` }
  } catch (e) {
    if (!controller.signal.aborted) error.value = e instanceof Error ? e.message : String(e)
  } finally {
    if (job.value === controller) {
      job.value = null
      status.value = ''
    }
  }
}
onBeforeUnmount(() => {
  job.value?.abort()
  clearPdf()
})
</script>

<template>
  <div class="book-page">
    <header class="page-head">
      <h1>Book</h1>
      <p class="lede">Choose modules and print them as one LaTeX book. Each chapter comes after the ones it builds on.</p>
    </header>

    <div class="book-columns">
      <section aria-labelledby="book-choose">
        <h2 id="book-choose">Modules</h2>
        <p class="book-actions">
          <button type="button" class="btn" @click="toggle(everything, true)">Select all</button>
          <button type="button" class="btn" :disabled="!selected.size" @click="toggle(everything, false)">Clear</button>
        </p>
        <template v-for="d in domains" :key="d.id">
          <h3 v-if="domains.length > 1">{{ d.title }}</h3>
          <details v-for="s in d.subjects" :key="s.id" class="book-subject">
            <summary>
              <input
                type="checkbox"
                :aria-label="`All of ${s.title}`"
                :checked="count(s) === ids(s).length"
                :indeterminate="count(s) > 0 && count(s) < ids(s).length"
                @click.stop
                @change="toggle(ids(s), checked($event))"
              />
              <span>{{ s.title }}</span>
              <span class="muted">{{ count(s) }}/{{ ids(s).length }}</span>
            </summary>
            <label v-for="m in written(s)" :key="m.id">
              <input type="checkbox" :checked="selected.has(m.id)" @change="toggle([m.id], checked($event))" />
              <span>{{ m.title }}</span>
            </label>
          </details>
        </template>
      </section>

      <section aria-labelledby="book-order">
        <h2 id="book-order">Reading order</h2>
        <label class="book-option">
          <input v-model="addPrerequisites" type="checkbox" />
          <span>Add the prerequisites of the chosen modules</span>
        </label>
        <p v-if="!selected.size" class="muted">Nothing selected yet.</p>
        <template v-else>
          <p class="muted" role="status">
            {{ plural(chosen.size, 'chapter') }}<template v-if="added">, {{ added }} added as {{ added === 1 ? 'a prerequisite' : 'prerequisites' }}</template>
          </p>
          <label class="book-title">
            <span>Title</span>
            <input v-model="title" type="text" class="text-input" placeholder="Chosen from the contents" />
          </label>
          <label class="book-option">
            <input v-model="withFigures" type="checkbox" />
            <span>Include the figures</span>
          </label>
          <label class="book-option">
            <input v-model="withNotes" type="checkbox" :disabled="!noteCount" />
            <span>
              Include my notes
              <span class="muted">({{ noteCount ? `${noteCount}, in the margins` : 'none on these modules' }})</span>
            </span>
          </label>
          <p class="muted book-hint">
            Highlights and comments go beside the text, module notes at the end of each chapter. Export or import them on the <RouterLink to="/notes">Notes</RouterLink> page.
          </p>
          <p class="book-actions">
            <button v-if="!job" type="button" class="btn book-build" @click="build">Build PDF</button>
            <button v-else type="button" class="btn" @click="job.abort()">Cancel</button>
            <a v-if="pdf" :href="pdf.url" :download="pdf.name">Download the PDF</a>
            <a v-if="pdf" :href="pdf.url" target="_blank">Open it</a>
          </p>
          <p v-if="status" role="status">{{ status }}</p>
          <p class="muted book-hint">
            The book is typeset with LaTeX in this browser, which downloads about 11 MB the first time. A chapter takes
            seconds, the whole library a few minutes. Keep this tab in view while the figures are drawn.
            The TeX engine and fonts have <a href="https://github.com/federicobaldini/f-lab/tree/master/vendor/pdftex">their own licences</a>.
          </p>
          <pre v-if="error" class="error-text book-error" role="alert">{{ error }}</pre>

          <div v-for="(p, i) in parts" :key="i" class="book-part">
            <h3>{{ p.title }}<template v-if="p.continued"> (continued)</template></h3>
            <ol :start="p.chapters[0]!.number">
              <li v-for="c in p.chapters" :key="c.id">
                <RouterLink :to="`/${c.id}`">{{ c.title }}</RouterLink>
                <span v-if="c.added" class="muted"> · prerequisite</span>
              </li>
            </ol>
          </div>
        </template>
      </section>
    </div>
  </div>
</template>

<style scoped>
.book-columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
  gap: 1rem 3rem;
  align-items: start;
}
h2 {
  font-size: 1.25rem;
}
h3 {
  margin: 1.2rem 0 0.4rem;
  font-size: 1rem;
}
.book-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
}
.btn:disabled {
  opacity: 0.5;
  cursor: default;
}
.book-build {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--bg);
}
.book-subject {
  border-bottom: 1px solid var(--line);
}
.book-subject summary,
.book-subject label,
.book-option {
  display: flex;
  gap: 0.6rem;
  align-items: baseline;
  padding: 0.4rem 0;
  cursor: pointer;
}
.book-subject summary span:nth-of-type(1) {
  flex: 1;
}
.book-subject label {
  padding-left: 1.5rem;
}
.book-subject label:last-child {
  padding-bottom: 0.8rem;
}
input[type='checkbox'] {
  accent-color: var(--accent);
}
.book-title {
  display: flex;
  gap: 0.6rem;
  align-items: center;
}
.book-title input {
  flex: 1;
  font-family: inherit;
}

.book-error {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.book-hint {
  font-size: 0.88rem;
}
.book-part ol {
  margin: 0;
  padding-left: 2.2rem;
}
</style>
