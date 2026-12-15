<script setup lang="ts">
/**
 * Highlights and comments over a module's prose. Selecting text offers Highlight, Comment
 * and, over existing highlights, Remove; a selected term also offers Look up, which shows
 * its dictionary entry and keeps the term highlighted while the entry is open. On wide screens comments sit in the free column
 * beside the text; on narrow screens a sheet opens from the bottom. Highlights are drawn
 * with the CSS Custom Highlight API, so the module's text is never modified. Formulas are
 * the exception: the API would only paint their scattered glyphs, so a highlighted formula
 * gets a data-annotated attribute and is drawn as one block by CSS. A tap on a formula
 * selects it whole.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { FORMULA, contextOf, formulasIn, locateQuote, mapText, passageHtml, rangeAt, selectionOffsets } from './anchoring'
import { hasMath } from './math'
import NoteText from './NoteText.vue'
import { sanitizePassage } from './sanitize'
import { addHighlight, highlightsOf, removeHighlight, setComment } from './store'
import LookupCard from '@/lookup/LookupCard.vue'
import { lookupTerm } from '@/lookup/dictionary'

const props = defineProps<{
  /** The rendered prose (.prose); null while the module loads. */
  root: HTMLElement | null
  module: string
  /** The subject's and domain's titles, which order the senses of a looked-up term. */
  context: string[]
  /** Highlight to scroll to and open once it is found (from the notes page). */
  focus: string | null
}>()

/** Matches the three-column module layout in main.css. */
const WIDE_MIN = 1180
const CARD_SPACING = 10
const COMMENT_SAVE_MS = 500

const highlights = computed(() => highlightsOf(props.module))
const ranges = ref(new Map<string, Range>())
/** The formulas each highlight covers, drawn as blocks rather than glyph by glyph. */
let formulas = new Map<string, Element[]>()
const activeId = ref<string | null>(null)
const draft = ref('')
const toolbar = ref<{ left: number; top: number; below: boolean } | null>(null)
const overlapped = ref<string[]>([])
/** The selected term, when the selection is one (a few words, no formula). */
const term = ref<string | null>(null)
const lookup = ref<{ term: string; anchor: { left: number; right: number; top: number; bottom: number } } | null>(null)
const wide = ref(false)
const cardTops = ref(new Map<string, number>())
const marginEl = ref<HTMLElement | null>(null)
let saveTimer: ReturnType<typeof setTimeout> | undefined
let resize: ResizeObserver | undefined
let focused: string | null = null

const active = computed(() => highlights.value.find((h) => h.id === activeId.value) ?? null)
/** The active passage with its formulas rendered, for the bottom sheet. */
const activePassage = computed(() => (active.value?.html ? sanitizePassage(active.value.html) : ''))
/** In the margin: every commented highlight, plus the one being edited. */
const marginCards = computed(() =>
  highlights.value.filter((h) => ranges.value.has(h.id) && (h.comment || h.id === activeId.value)),
)

const registry = () => ('highlights' in CSS ? CSS.highlights : null)

function markFormulas() {
  props.root?.querySelectorAll('[data-annotated]').forEach((el) => el.removeAttribute('data-annotated'))
  for (const [id, els] of formulas) {
    if (!ranges.value.has(id)) continue
    for (const el of els) if (el.getAttribute('data-annotated') !== 'active') el.setAttribute('data-annotated', id === activeId.value ? 'active' : '')
  }
}

function paint() {
  markFormulas()
  const reg = registry()
  if (!reg) return
  const all = [...ranges.value.values()]
  if (all.length) reg.set('annotation', new Highlight(...all))
  else reg.delete('annotation')
  const current = activeId.value ? ranges.value.get(activeId.value) : undefined
  if (current) reg.set('annotation-active', new Highlight(current))
  else reg.delete('annotation-active')
}

/** Finds every highlight in the current text again and redraws them. */
function anchorAll() {
  const next = new Map<string, Range>()
  const covered = new Map<string, Element[]>()
  if (props.root) {
    const map = mapText(props.root)
    for (const h of highlights.value) {
      const at = locateQuote(map.text, h.quote, h.prefix, h.suffix)
      const range = at >= 0 ? rangeAt(map, at, at + h.quote.length) : null
      if (!range) continue
      next.set(h.id, range)
      const els = formulasIn(props.root, range)
      if (els.length) covered.set(h.id, els)
    }
  }
  ranges.value = next
  formulas = covered
  paint()
  void layout()
}

/** Margin cards sit next to their passage and push each other down when they would overlap. */
async function layout() {
  wide.value = window.innerWidth >= WIDE_MIN
  const page = marginEl.value?.offsetParent ?? props.root?.closest('.module-page')
  if (!wide.value || !page) return
  const top = page.getBoundingClientRect().top
  const wanted = marginCards.value
    .map((h) => ({ id: h.id, top: (ranges.value.get(h.id)?.getBoundingClientRect().top ?? 0) - top }))
    .sort((a, b) => a.top - b.top)
  cardTops.value = new Map(wanted.map(({ id, top }) => [id, top]))
  await nextTick()
  const tops = new Map<string, number>()
  let floor = -Infinity
  for (const { id, top } of wanted) {
    const el = marginEl.value?.querySelector<HTMLElement>(`[data-id="${id}"]`)
    const placed = Math.max(top, floor)
    tops.set(id, placed)
    floor = placed + (el?.offsetHeight ?? 60) + CARD_SPACING
  }
  cardTops.value = tops
}

function selectionInRoot(): Range | null {
  const selection = window.getSelection()
  if (!selection || selection.isCollapsed || !selection.rangeCount || !props.root) return null
  const range = selection.getRangeAt(0)
  if (!props.root.contains(range.commonAncestorContainer) || !range.toString().trim()) return null
  return range
}

function overlapping(range: Range): string[] {
  return [...ranges.value]
    .filter(
      ([, r]) =>
        range.compareBoundaryPoints(Range.END_TO_START, r) < 0 && range.compareBoundaryPoints(Range.START_TO_END, r) > 0,
    )
    .map(([id]) => id)
}

function onSelectionChange() {
  const range = selectionInRoot()
  if (!range) {
    toolbar.value = null
    return
  }
  overlapped.value = overlapping(range)
  term.value = props.root && !formulasIn(props.root, range).length ? lookupTerm(range.toString()) : null
  const rect = range.getBoundingClientRect()
  // On touch screens the system menu sits above the selection, so ours goes below.
  const below = matchMedia('(pointer: coarse)').matches
  const left = Math.min(Math.max(rect.left + rect.width / 2, 120), window.innerWidth - 120)
  toolbar.value = { left, top: below ? rect.bottom + 12 : rect.top - 10, below }
}

async function highlightSelection(withComment: boolean) {
  const range = selectionInRoot()
  if (!range || !props.root) return
  const map = mapText(props.root)
  const [from, to] = selectionOffsets(map, range)
  window.getSelection()?.removeAllRanges()
  toolbar.value = null
  if (to <= from) return
  const exact = rangeAt(map, from, to)
  const created = addHighlight({ module: props.module, ...contextOf(map.text, from, to), html: exact ? passageHtml(exact) : '' })
  await nextTick()
  anchorAll()
  if (withComment) open(created.id)
}

function open(id: string) {
  if (activeId.value && activeId.value !== id) saveNow()
  activeId.value = id
  draft.value = highlights.value.find((h) => h.id === id)?.comment ?? ''
  paint()
  void layout().then(() => {
    const scope = wide.value ? marginEl.value : document.querySelector('.annotation-sheet')
    scope?.querySelector<HTMLTextAreaElement>('textarea')?.focus({ preventScroll: true })
  })
}

function saveNow() {
  clearTimeout(saveTimer)
  if (activeId.value) setComment(activeId.value, draft.value.trim())
}

function onDraftInput(value: string) {
  draft.value = value
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveNow()
    void layout()
  }, COMMENT_SAVE_MS)
}

function close() {
  saveNow()
  activeId.value = null
  paint()
  void layout()
}

function remove(id: string) {
  clearTimeout(saveTimer)
  if (activeId.value === id) activeId.value = null
  removeHighlight(id)
  ranges.value.delete(id)
  formulas.delete(id)
  paint()
  void layout()
}

function lookUpSelection() {
  const range = selectionInRoot()
  if (!range || !term.value) return
  const { left, right, top, bottom } = range.getBoundingClientRect()
  lookup.value = { term: term.value, anchor: { left, right, top, bottom } }
  // The selection goes (or the toolbar would come back), so the term is painted instead.
  const painted = new Highlight(range.cloneRange())
  painted.priority = 1
  registry()?.set('lookup', painted)
  window.getSelection()?.removeAllRanges()
  toolbar.value = null
}

function closeLookup() {
  lookup.value = null
  registry()?.delete('lookup')
}

function removeSelected() {
  const ids = overlapped.value
  window.getSelection()?.removeAllRanges()
  toolbar.value = null
  ids.forEach(remove)
}

/**
 * Which highlight is under a point, from the highlighted text's own rectangles (works in
 * every browser) and, for formulas, from the whole formula's box.
 */
function highlightAt(x: number, y: number): string | null {
  const inside = (rect: DOMRect) => x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
  for (const [id, range] of ranges.value) {
    if ([...range.getClientRects()].some(inside)) return id
    if (formulas.get(id)?.some((el) => [...el.getClientRects()].some(inside))) return id
  }
  return null
}

/** Selects a whole formula, which is hard to do by dragging (above all on a phone). */
function selectFormula(formula: Element) {
  const selection = window.getSelection()
  if (!selection) return
  const range = document.createRange()
  range.selectNode(formula)
  selection.removeAllRanges()
  selection.addRange(range)
}

function onRootClick(event: MouseEvent) {
  const target = event.target as Element
  if (selectionInRoot() || target.closest('a, button, input, figure')) return
  const id = highlightAt(event.clientX, event.clientY)
  if (id) return open(id)
  const formula = target.closest(FORMULA)
  if (formula && props.root?.contains(formula)) selectFormula(formula)
}

function scrollToFocus() {
  if (!props.focus || focused === props.focus) return
  const range = ranges.value.get(props.focus)
  if (!range) return
  focused = props.focus
  range.startContainer.parentElement?.closest('details:not([open])')?.setAttribute('open', '')
  const rect = range.getBoundingClientRect()
  window.scrollTo({ top: window.scrollY + rect.top - window.innerHeight / 3, behavior: 'smooth' })
  open(props.focus)
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && activeId.value) close()
}

watch(
  () => props.root,
  async (root, old) => {
    old?.removeEventListener('click', onRootClick)
    activeId.value = null
    resize?.disconnect()
    await nextTick()
    if (!root) return
    root.addEventListener('click', onRootClick)
    anchorAll()
    scrollToFocus()
    resize = new ResizeObserver(() => void layout())
    resize.observe(root)
  },
  { immediate: true, flush: 'post' },
)
watch(
  () => highlights.value.map((h) => h.id).join(),
  () => anchorAll(),
)
watch(
  () => props.focus,
  () => scrollToFocus(),
)

onMounted(() => {
  document.addEventListener('selectionchange', onSelectionChange)
  document.addEventListener('keydown', onKey)
  window.addEventListener('resize', layout)
  window.addEventListener('pagehide', saveNow)
})
onBeforeUnmount(() => {
  saveNow()
  document.removeEventListener('selectionchange', onSelectionChange)
  document.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', layout)
  window.removeEventListener('pagehide', saveNow)
  props.root?.removeEventListener('click', onRootClick)
  props.root?.querySelectorAll('[data-annotated]').forEach((el) => el.removeAttribute('data-annotated'))
  resize?.disconnect()
  registry()?.delete('annotation')
  registry()?.delete('annotation-active')
  registry()?.delete('lookup')
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="toolbar"
      class="selection-toolbar"
      :class="{ below: toolbar.below }"
      :style="{ left: `${toolbar.left}px`, top: `${toolbar.top}px` }"
      role="toolbar"
      aria-label="Selected text"
      @mousedown.prevent
    >
      <button type="button" @click="highlightSelection(false)">Highlight</button>
      <button type="button" @click="highlightSelection(true)">Comment</button>
      <button v-if="term" type="button" @click="lookUpSelection">Look up</button>
      <button v-if="overlapped.length" type="button" @click="removeSelected">Remove</button>
    </div>
  </Teleport>

  <Teleport to="body">
    <Transition name="lookup">
      <LookupCard v-if="lookup" :term="lookup.term" :context="context" :anchor="lookup.anchor" @close="closeLookup" />
    </Transition>
  </Teleport>

  <aside v-if="wide && marginCards.length" ref="marginEl" class="annotation-margin" aria-label="Comments">
    <div
      v-for="h in marginCards"
      :key="h.id"
      class="annotation-card"
      :class="{ active: h.id === activeId }"
      :data-id="h.id"
      :style="{ top: `${cardTops.get(h.id) ?? 0}px` }"
      @click="h.id !== activeId && open(h.id)"
    >
      <template v-if="h.id === activeId">
        <textarea
          :value="draft"
          rows="2"
          maxlength="4000"
          placeholder="Write a comment… Formulas: $x^2$"
          aria-label="Comment on the highlighted passage"
          @input="onDraftInput(($event.target as HTMLTextAreaElement).value)"
        ></textarea>
        <p v-if="hasMath(draft)" class="note-preview"><NoteText :text="draft" @drawn="layout" /></p>
        <div class="annotation-buttons">
          <button type="button" class="annotation-remove" @click.stop="remove(h.id)">Delete</button>
          <button type="button" class="annotation-done" @click.stop="close">Done</button>
        </div>
      </template>
      <button v-else type="button" class="annotation-comment" :aria-label="`Edit comment: ${h.comment}`">
        <NoteText :text="h.comment" @drawn="layout" />
      </button>
    </div>
  </aside>

  <Teleport to="body">
    <Transition name="sheet">
      <div v-if="active && !wide" class="annotation-sheet" role="dialog" aria-label="Comment on the passage">
        <p class="aside-title">Comment</p>
        <blockquote v-if="activePassage" class="quote-html" v-html="activePassage"></blockquote>
        <blockquote v-else>{{ active.quote }}</blockquote>
        <textarea
          :value="draft"
          rows="2"
          maxlength="4000"
          placeholder="Write a comment… Formulas: $x^2$"
          aria-label="Comment on the highlighted passage"
          @input="onDraftInput(($event.target as HTMLTextAreaElement).value)"
        ></textarea>
        <p v-if="hasMath(draft)" class="note-preview"><NoteText :text="draft" /></p>
        <div class="annotation-buttons">
          <button type="button" class="annotation-remove" @click="remove(active.id)">Delete highlight</button>
          <button type="button" class="annotation-done" @click="close">Done</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
