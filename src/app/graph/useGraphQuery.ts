/**
 * URL-backed state shared by the graph views: checked domains, selected subject, pinned item,
 * "only this tree", whether dependents are shown, and the availability / reading-progress view. Everything lives in the query
 * string so a view can be bookmarked and compared across pages.
 */
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DOMAINS, type DomainId, subjectById } from '@/registry'

export const DOMAIN_IDS = Object.keys(DOMAINS) as DomainId[]

/** Colour token of a domain, by its position in DOMAINS (c1…c5). */
export const domainColour = (d: DomainId) => `var(--c${DOMAINS[d].order})`

export const VIEWS = { status: 'Availability', progress: 'Reading progress' } as const
export type View = keyof typeof VIEWS

export function useGraphQuery() {
  const route = useRoute()
  const router = useRouter()
  const param = (key: string) => (typeof route.query[key] === 'string' ? (route.query[key] as string) : undefined)
  const setQuery = (patch: Record<string, string | undefined>) => router.replace({ query: { ...route.query, ...patch } })

  const view = computed<View>(() => (param('view') === 'progress' ? 'progress' : 'status'))
  const setView = (v: View) => setQuery({ view: v === 'status' ? undefined : v })

  /** No `domain` parameter means all domains; otherwise it lists the checked ones, comma-separated. */
  const domains = computed<Set<DomainId>>(() => {
    const d = param('domain')
    if (d === undefined) return new Set(DOMAIN_IDS)
    return new Set(d.split(',').filter((x): x is DomainId => x in DOMAINS))
  })
  const subject = computed(() => {
    const s = param('subject')
    return s && subjectById.has(s) ? s : 'all'
  })
  const setSubject = (s: string) => setQuery({ subject: s === 'all' ? undefined : s })
  const toggleDomain = (id: DomainId) => {
    const next = new Set(domains.value)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    const keep = subject.value !== 'all' && next.has(subjectById.get(subject.value)!.domain)
    setQuery({
      domain: next.size === DOMAIN_IDS.length ? undefined : DOMAIN_IDS.filter((x) => next.has(x)).join(','),
      subject: keep ? subject.value : undefined,
    })
  }

  const focus = computed(() => param('focus') ?? null)
  const only = computed(() => param('only') === '1')
  const setFocus = (id: string | null) => setQuery({ focus: id ?? undefined, only: id ? param('only') : undefined })
  const toggleFocus = (id: string) => setFocus(focus.value === id ? null : id)
  const setOnly = (on: boolean) => setQuery({ only: on ? '1' : undefined })

  /** Off by default: a pinned or hovered item shows only what it builds on, not what builds on it. */
  const dependents = computed(() => param('dependents') === '1')
  const setDependents = (on: boolean) => setQuery({ dependents: on ? '1' : undefined })

  return {
    param,
    setQuery,
    view,
    setView,
    domains,
    toggleDomain,
    subject,
    setSubject,
    focus,
    setFocus,
    toggleFocus,
    only,
    setOnly,
    dependents,
    setDependents,
  }
}
