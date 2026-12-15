<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { fold } from '@/glossary/text'
import { moduleById, modules, subjectById } from '@/registry'
import type { Highlight } from '@/notes/model'
import NoteText from '@/notes/NoteText.vue'
import { sanitizePassage } from '@/notes/sanitize'
import { exportNotes, highlights, importNotes, moduleNotes, readModules, removeHighlight, saved } from '@/notes/store'

document.title = 'Notes · f-lab'

const filter = ref('')
const message = ref('')

interface ModuleGroup {
  id: string
  title: string
  subject: string
  note: string
  highlights: Highlight[]
}

const sectionId = (module: string) => `notes-${module.replaceAll('/', '-')}`

const groups = computed<ModuleGroup[]>(() => {
  const q = fold(filter.value.trim())
  const hit = (s: string) => !q || fold(s).includes(q)
  const ids = new Set([...highlights.value.map((h) => h.module), ...Object.keys(moduleNotes.value)])
  const order = new Map(modules.map((m, i) => [m.id, i]))
  return [...ids]
    .sort((a, b) => (order.get(a) ?? Infinity) - (order.get(b) ?? Infinity) || a.localeCompare(b))
    .map((id) => {
      const m = moduleById.get(id)
      const title = m?.title ?? id
      const note = moduleNotes.value[id]?.text ?? ''
      const all = highlights.value.filter((h) => h.module === id)
      const titleHit = q && hit(title)
      return {
        id,
        title,
        subject: m ? (subjectById.get(m.subject)?.title ?? '') : 'Module no longer in the library',
        note: titleHit || hit(note) ? note : '',
        highlights: titleHit ? all : all.filter((h) => hit(h.quote) || hit(h.comment)),
      }
    })
    .filter((g) => g.note || g.highlights.length)
})

const total = computed(() => highlights.value.length + Object.keys(moduleNotes.value).length)
/** Export also carries the read marks, so it is useful even without notes. */
const exportable = computed(() => total.value + readModules.value.size)
const passages = new Map<string, string>()
function passage(h: Highlight): string {
  if (!h.html) return ''
  let html = passages.get(h.id)
  if (html === undefined) passages.set(h.id, (html = sanitizePassage(h.html)))
  return html
}

function download() {
  const blob = new Blob([exportNotes()], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `f-lab-notes-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(a.href)
}

async function upload(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  try {
    const incoming = importNotes(await file.text())
    const n = incoming.highlights.length
    const m = Object.keys(incoming.notes).length
    passages.clear()
    message.value = `Imported ${n} highlight${n === 1 ? '' : 's'} and ${m} module note${m === 1 ? '' : 's'}; notes already here were kept.`
  } catch {
    message.value = 'That file is not an f-lab notes export.'
  }
}

function remove(h: Highlight) {
  if (confirm('Delete this highlight and its comment?')) removeHighlight(h.id)
}
</script>

<template>
  <div class="notes-page">
    <header class="page-head">
      <h1>Notes</h1>
      <p class="lede">Your highlights, comments and module notes, by module. Select any passage in a module to add one.</p>
    </header>

    <div class="notes-tools">
      <input v-model="filter" type="search" class="search" placeholder="Filter notes…" aria-label="Filter notes" />
      <button type="button" class="tool-button" :disabled="!exportable" @click="download">Export</button>
      <label class="tool-button">
        Import
        <input type="file" accept="application/json,.json" class="visually-hidden" @change="upload" />
      </label>
    </div>
    <p class="notes-status muted" role="status">
      <template v-if="message">{{ message }}</template>
      <template v-else-if="!saved">This browser is not saving notes right now. Export them so they are not lost.</template>
      <template v-else>Notes and read marks are kept in this browser only. Export them to keep a copy or to move them to another device. The <RouterLink to="/book">Book</RouterLink> page can print them with the modules.</template>
    </p>

    <p v-if="!total" class="empty-state">
      No notes yet. Open a module, select a sentence or a formula, and choose <strong>Highlight</strong> or
      <strong>Comment</strong>. At the end of each module there is also room for your own summary.
    </p>
    <p v-else-if="!groups.length" class="empty-state">Nothing matches “{{ filter }}”.</p>

    <section v-for="g in groups" :id="sectionId(g.id)" :key="g.id" class="notes-module">
      <p class="notes-subject muted">{{ g.subject }}</p>
      <h2>
        <RouterLink v-if="moduleById.has(g.id)" :to="`/${g.id}`">{{ g.title }}</RouterLink>
        <template v-else>{{ g.title }}</template>
      </h2>
      <p v-if="g.note" class="notes-summary"><NoteText :text="g.note" /></p>
      <ul class="notes-list">
        <li v-for="h in g.highlights" :key="h.id">
          <RouterLink class="notes-passage" :to="{ path: `/${g.id}`, query: { highlight: h.id } }">
            <span v-if="passage(h)" class="quote-html" v-html="passage(h)" />
            <q v-else>{{ h.quote }}</q>
            <span v-if="h.comment" class="notes-comment"><NoteText :text="h.comment" /></span>
          </RouterLink>
          <button type="button" class="notes-remove" :aria-label="`Delete highlight: ${h.quote.slice(0, 60)}`" @click="remove(h)">
            ×
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>
