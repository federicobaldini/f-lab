<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import FindInPage from '@/glossary/FindInPage.vue'
import Annotations from '@/notes/Annotations.vue'
import ModuleNote from '@/notes/ModuleNote.vue'
import ReadToggle from '@/notes/ReadToggle.vue'
import { readModules } from '@/notes/store'
import { dependents, learningPath } from '@/registry/graph'
import { DOMAINS, moduleById, modules, subjectById } from '@/registry'
import ModuleBadges from '../components/ModuleBadges.vue'
import { type ActiveSection, activeSection, type TocHeading } from '../toc'
import NotFoundPage from './NotFoundPage.vue'

const props = defineProps<{ domain: string; subject: string; topic: string }>()
const id = computed(() => `${props.domain}/${props.subject}/${props.topic}`)
const entry = computed(() => moduleById.get(id.value))
const subject = computed(() => (entry.value ? subjectById.get(entry.value.subject) : undefined))

const Content = computed(() => {
  const load = entry.value?.load
  return load ? defineAsyncComponent({ loader: load, delay: 150 }) : null
})

const prerequisites = computed(() => (entry.value?.prerequisites ?? []).map((p) => moduleById.get(p)!).filter(Boolean))
const path = computed(() => learningPath(modules, id.value).map((p) => moduleById.get(p)!))
const usedBy = computed(() => dependents(modules, id.value).map((p) => moduleById.get(p)!))
/** Senses of a looked-up word that use these words come first. */
const lookupContext = computed(() => [subject.value?.title ?? '', DOMAINS[props.domain as keyof typeof DOMAINS]?.title ?? ''].filter(Boolean))
const siblings = computed(() => subject.value?.modules ?? [])
const position = computed(() => siblings.value.findIndex((m) => m.id === id.value))
const prev = computed(() => siblings.value[position.value - 1])
const next = computed(() => siblings.value[position.value + 1])

// Table of contents, collected from rendered headings (content loads asynchronously).
const article = ref<HTMLElement | null>(null)
const toc = ref<{ id: string; text: string; level: number }[]>([])
/** The rendered module text, once its chunk has loaded: highlights and find-in-page work on it. */
const prose = ref<HTMLElement | null>(null)
let observer: MutationObserver | undefined
function collect() {
  prose.value = article.value?.querySelector<HTMLElement>('.prose') ?? null
  const hs = article.value?.querySelectorAll<HTMLElement>('.prose h2[id], .prose h3[id]') ?? []
  toc.value = [...hs].map((h) => ({ id: h.id, text: h.textContent ?? '', level: h.tagName === 'H2' ? 2 : 3 }))
}
// From the notes page (?highlight=<id>) and the index page (?find=<word>#<section>).
const route = useRoute()
const router = useRouter()
const queryValue = (v: unknown) => (typeof v === 'string' && v ? v : null)
const focusHighlight = computed(() => queryValue(route.query.highlight))
const find = computed(() => queryValue(route.query.find))
function stopFind() {
  const { find: _, ...query } = route.query
  void router.replace({ query, hash: route.hash })
}

// Scroll spy: highlight the heading the reader is in (and its enclosing section).
const SPY_OFFSET = 120 // px below the viewport top: sticky header plus breathing room
const current = ref<ActiveSection>({ active: null, section: null })
const tocNav = ref<HTMLElement | null>(null)
let frame = 0
function spy() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const headings: TocHeading[] = toc.value.flatMap((h) => {
      const el = document.getElementById(h.id)
      return el ? [{ id: h.id, level: h.level, top: el.getBoundingClientRect().top }] : []
    })
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    current.value = activeSection(headings, SPY_OFFSET, atBottom)
  })
}
// Keep the active entry visible when the contents list itself scrolls.
watch(
  () => current.value.active,
  (active) => {
    const nav = tocNav.value
    const link = active ? nav?.querySelector<HTMLElement>(`[data-id="${CSS.escape(active)}"]`) : null
    if (!nav || !link) return
    const top = link.offsetTop - nav.offsetTop
    if (top < nav.scrollTop + 40 || top > nav.scrollTop + nav.clientHeight - 40) nav.scrollTop = top - nav.clientHeight / 2
  },
)

onMounted(() => {
  observer = new MutationObserver(() => {
    collect()
    spy()
  })
  if (article.value) observer.observe(article.value, { childList: true, subtree: true })
  window.addEventListener('scroll', spy, { passive: true })
  window.addEventListener('resize', spy, { passive: true })
})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', spy)
  window.removeEventListener('resize', spy)
  cancelAnimationFrame(frame)
})
watch(id, () => nextTick(collect))
watch(
  entry,
  (e) => {
    document.title = e ? `${e.title} · f-lab` : 'f-lab'
  },
  { immediate: true },
)
</script>

<template>
  <NotFoundPage v-if="!entry" />
  <div v-else class="module-layout">
    <aside class="module-aside">
      <nav v-if="toc.length" ref="tocNav" class="toc" aria-label="Contents">
        <p class="aside-title">Contents</p>
        <a
          v-for="h in toc"
          :key="h.id"
          :href="`#${h.id}`"
          :data-id="h.id"
          :class="[`toc-l${h.level}`, { active: current.active === h.id, 'in-section': current.section === h.id && current.active !== h.id }]"
          :aria-current="current.active === h.id ? 'location' : undefined"
          >{{ h.text }}</a
        >
      </nav>
    </aside>

    <article ref="article" class="module-page">
      <nav class="breadcrumbs">
        <RouterLink to="/">Library</RouterLink> / {{ DOMAINS[entry.domain].title }} /
        <RouterLink v-if="subject" :to="`/${subject.id}`">{{ subject.title }}</RouterLink>
      </nav>
      <header class="module-header">
        <h1>{{ entry.title }}</h1>
        <p class="lede">{{ entry.summary }}</p>
        <ModuleBadges :level="entry.level" :status="entry.status" :read="readModules.has(entry.id)" />
        <div v-if="prerequisites.length" class="prereqs">
          <span class="muted">Prerequisites:</span>
          <RouterLink v-for="p in prerequisites" :key="p.id" :to="`/${p.id}`" :class="p.status">{{ p.title }}</RouterLink>
          <details v-if="path.length > prerequisites.length" class="path">
            <summary>full path ({{ path.length }})</summary>
            <ol>
              <li v-for="p in path" :key="p.id"><RouterLink :to="`/${p.id}`">{{ p.title }}</RouterLink></li>
            </ol>
          </details>
        </div>
      </header>

      <template v-if="Content">
        <component :is="Content" :key="id" />
        <Annotations :key="`notes-${id}`" :root="prose" :module="id" :context="lookupContext" :focus="focusHighlight" />
        <FindInPage v-if="find" :root="prose" :query="find" :anchor="route.hash.slice(1) || null" @close="stopFind" />
        <ModuleNote :module="id" />
        <ReadToggle :module="id" />
      </template>
      <section v-else class="planned">
        <p>This module is <strong>planned</strong>. It will cover:</p>
        <ul v-if="entry.outline?.length">
          <li v-for="o in entry.outline" :key="o">{{ o }}</li>
        </ul>
        <p class="muted">
          To implement it, ask Claude: <code>/new-module {{ entry.id }}</code>
        </p>
      </section>

      <section v-if="entry.references?.length" class="references">
        <h2>References</h2>
        <ol>
          <li v-for="r in entry.references" :key="r.title">
            {{ r.authors }}, <cite>{{ r.title }}</cite><template v-if="r.note">, {{ r.note }}</template><template v-if="r.year"> ({{ r.year }})</template>.
          </li>
        </ol>
      </section>

      <footer class="module-footer">
        <div v-if="usedBy.length" class="used-by">
          <span class="muted">Leads to:</span>
          <RouterLink v-for="d in usedBy" :key="d.id" :to="`/${d.id}`" :class="d.status">{{ d.title }}</RouterLink>
        </div>
        <nav class="pager">
          <RouterLink v-if="prev" :to="`/${prev.id}`" class="prev">← {{ prev.title }}</RouterLink>
          <span v-else />
          <RouterLink v-if="next" :to="`/${next.id}`" class="next">{{ next.title }} →</RouterLink>
        </nav>
      </footer>
    </article>
  </div>
</template>
