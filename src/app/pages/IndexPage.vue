<script setup lang="ts">
/**
 * Index of terms, as at the back of a book: the vocabulary of the library from A to Z,
 * and for a searched word, where it is defined, where it is a heading, and every
 * paragraph that mentions it. Common words ("the", "of") are not searched.
 */
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { richHtml } from '@/glossary/render'
import { type BlockHit, browse, groupTerms, searchMentions, searchTerms, snippet, type TermGroup } from '@/glossary/search'
import { fold, MATH, MIN_WORD, queryPattern, queryProblem } from '@/glossary/text'
import type { IndexedTerm, Rich, TermIndex } from '@/glossary/types'
import { highlights, moduleNotes } from '@/notes/store'
import { moduleById, modules } from '@/registry'

document.title = 'Index · f-lab'

const route = useRoute()
const router = useRouter()
const index = shallowRef<TermIndex | null>(null)
const failed = ref(false)
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const expanded = ref(new Set<string>())

const TERM_LIMIT = 40
const SNIPPETS_SHOWN = 3

onMounted(async () => {
  try {
    index.value = (await import('virtual:term-index')).default
  } catch {
    failed.value = true
  }
})

// Keep the query in the address, so a search can be bookmarked and Back returns to it.
let timer: ReturnType<typeof setTimeout> | undefined
watch(query, (q) => {
  clearTimeout(timer)
  timer = setTimeout(() => void router.replace({ query: q.trim() ? { q: q.trim() } : {} }), 250)
})
watch(
  () => route.query.q,
  (q) => {
    if (typeof q === 'string' && q !== query.value.trim()) query.value = q
  },
)
onBeforeUnmount(() => clearTimeout(timer))

/** Module titles and tags are terms too. */
const registryTerms = computed<IndexedTerm[]>(() =>
  modules.flatMap((m) => [
    { text: m.title, kind: 'module', module: m.id, anchor: null, where: { text: '' } },
    ...m.tags.map((tag) => ({ text: tag, kind: 'tag', module: m.id, anchor: null, where: { text: '' } })),
  ]),
)
const groups = computed(() => (index.value ? groupTerms([...index.value.terms, ...registryTerms.value]) : []))
const letters = computed(() => browse(groups.value))

const q = computed(() => query.value.trim())
const problem = computed(() => (q.value ? queryProblem(q.value) : null))
const foundTerms = computed(() => (q.value ? searchTerms(groups.value, q.value) : []))
const mentions = computed(() => (q.value && index.value ? searchMentions(index.value.blocks, q.value) : []))
const mentionCount = computed(() => mentions.value.reduce((n, m) => n + m.count, 0))

const noteHits = computed(() => {
  const pattern = q.value ? queryPattern(q.value) : null
  if (!pattern) return []
  const test = (s: string) => {
    pattern.lastIndex = 0
    return pattern.test(fold(s))
  }
  return [
    ...highlights.value
      .filter((h) => test(h.quote) || test(h.comment))
      .map((h) => ({ key: h.id, module: h.module, text: h.comment || h.quote, to: { path: `/${h.module}`, query: { highlight: h.id } } })),
    ...Object.entries(moduleNotes.value)
      .filter(([, n]) => test(n.text))
      .map(([module, n]) => ({ key: `note-${module}`, module, text: n.text, to: { path: '/notes', hash: `#notes-${module.replaceAll('/', '-')}` } })),
  ]
})

const title = (module: string) => moduleById.get(module)?.title ?? module
const html = (r: Rich, marks: [number, number][] = []) => richHtml(r, marks)
function snippetHtml(hit: BlockHit): string {
  const s = snippet(hit.block, hit.ranges)
  return `${s.cutStart ? '… ' : ''}${html(s, s.ranges)}${s.cutEnd ? ' …' : ''}`
}
const plain = (r: Rich) => r.text.replaceAll(MATH, ' ').replace(/\s+/g, ' ').trim()

const KIND_LABEL: Record<string, string> = { module: 'module', tag: 'topic of the module', section: 'section' }

/** Link to a term's place: the box or heading, with the term marked when it is a word in the text. */
function termLink(t: IndexedTerm) {
  const hash = t.anchor ? `#${t.anchor}` : ''
  const words = plain(t)
  const marked = (t.kind === 'definition' || t.kind === 'bold') && !queryProblem(words)
  return marked ? { path: `/${t.module}`, query: { find: words }, hash } : { path: `/${t.module}`, hash }
}

function placeHtml(t: IndexedTerm): string {
  if (KIND_LABEL[t.kind]) return KIND_LABEL[t.kind]!
  return t.where.text ? html(t.where) : 'opening'
}

function toggle(module: string) {
  const next = new Set(expanded.value)
  if (next.has(module)) next.delete(module)
  else next.add(module)
  expanded.value = next
}

const shownTerms = (list: TermGroup[]) => list.slice(0, TERM_LIMIT)
const letterId = (l: string) => `letter-${l === '#' ? 'other' : l}`
</script>

<template>
  <div class="index-page">
    <header class="page-head">
      <h1>Index</h1>
      <p class="lede">
        Where each term is defined and where it is used, as at the back of a book. Search a word, or browse from A to Z.
      </p>
    </header>

    <div class="index-search">
      <input
        v-model="query"
        type="search"
        class="search"
        placeholder="derivative, winding number, Cauchy…"
        aria-label="Search the index"
        autofocus
      />
    </div>

    <p v-if="failed" class="empty-state" role="alert">The index could not be loaded.</p>
    <p v-else-if="!index" class="muted">Loading the index…</p>

    <template v-else-if="q">
      <p v-if="problem === 'common'" class="empty-state">
        “{{ q }}” is too common to search. Use a word of at least {{ MIN_WORD }} letters that carries meaning.
      </p>
      <template v-else>
        <p class="index-summary muted" role="status">
          {{ foundTerms.length }} term{{ foundTerms.length === 1 ? '' : 's' }} ·
          {{ mentionCount }} mention{{ mentionCount === 1 ? '' : 's' }} in {{ mentions.length }}
          module{{ mentions.length === 1 ? '' : 's' }}
        </p>

        <section v-if="foundTerms.length" class="index-section" aria-labelledby="index-terms">
          <h2 id="index-terms">Terms</h2>
          <dl class="term-list">
            <div v-for="g in shownTerms(foundTerms)" :key="g.key" class="term">
              <dt v-html="html(g.title)" />
              <dd>
                <RouterLink v-for="(t, i) in g.entries" :key="i" :to="termLink(t)" class="term-place" :data-kind="t.kind">
                  <span class="term-module">{{ title(t.module) }}</span>
                  <span class="term-where" v-html="placeHtml(t)" />
                </RouterLink>
              </dd>
            </div>
          </dl>
          <p v-if="foundTerms.length > TERM_LIMIT" class="muted">
            {{ foundTerms.length - TERM_LIMIT }} more terms; refine the search to see them.
          </p>
        </section>

        <section v-if="noteHits.length" class="index-section" aria-labelledby="index-notes">
          <h2 id="index-notes">In your notes</h2>
          <ul class="mention-list">
            <li v-for="n in noteHits" :key="n.key">
              <RouterLink :to="n.to" class="mention">
                <span class="mention-where">{{ title(n.module) }}</span>
                <span class="mention-text">{{ n.text }}</span>
              </RouterLink>
            </li>
          </ul>
        </section>

        <section v-if="mentions.length" class="index-section" aria-labelledby="index-mentions">
          <h2 id="index-mentions">Mentions</h2>
          <div v-for="m in mentions" :key="m.module" class="mention-module">
            <h3>
              <RouterLink :to="{ path: `/${m.module}`, query: { find: q } }">{{ title(m.module) }}</RouterLink>
              <span class="muted"> · {{ m.count }}</span>
            </h3>
            <ul class="mention-list">
              <li v-for="(hit, i) in expanded.has(m.module) ? m.hits : m.hits.slice(0, SNIPPETS_SHOWN)" :key="i">
                <RouterLink
                  :to="{ path: `/${m.module}`, query: { find: q }, hash: hit.block.anchor ? `#${hit.block.anchor}` : '' }"
                  class="mention"
                >
                  <span v-if="hit.block.where.text" class="mention-where" v-html="html(hit.block.where)" />
                  <span class="mention-text" v-html="snippetHtml(hit)" />
                </RouterLink>
              </li>
            </ul>
            <button v-if="m.hits.length > SNIPPETS_SHOWN" type="button" class="link-button" @click="toggle(m.module)">
              {{ expanded.has(m.module) ? 'Show fewer' : `Show all ${m.hits.length} paragraphs` }}
            </button>
          </div>
        </section>

        <p v-if="!foundTerms.length && !mentions.length && !noteHits.length" class="empty-state">
          Nothing in the library mentions “{{ q }}”. The modules are written in English.
        </p>
      </template>
    </template>

    <template v-else>
      <nav class="letter-nav" aria-label="Letters" :style="{ '--letters': letters.length, '--letters-narrow': Math.ceil(letters.length / 2) }">
        <a v-for="[l] in letters" :key="l" :href="`#${letterId(l)}`">{{ l }}</a>
      </nav>
      <section v-for="[l, list] in letters" :id="letterId(l)" :key="l" class="index-letter">
        <h2>{{ l }}</h2>
        <dl class="term-list">
          <div v-for="g in list" :key="g.key" class="term">
            <dt v-html="html(g.title)" />
            <dd>
              <RouterLink v-for="(t, i) in g.entries" :key="i" :to="termLink(t)" class="term-place" :data-kind="t.kind">
                <span class="term-module">{{ title(t.module) }}</span>
                <span class="term-where" v-html="placeHtml(t)" />
              </RouterLink>
            </dd>
          </div>
        </dl>
      </section>
    </template>
  </div>
</template>
