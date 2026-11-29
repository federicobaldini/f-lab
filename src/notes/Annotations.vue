<script setup lang="ts">
/**
 * Highlights and comments over a module's prose. Selecting text offers Highlight, Comment
 * and, over existing highlights, Remove. On wide screens comments sit in the free column
 * beside the text; on narrow screens a sheet opens from the bottom. Highlights are drawn
 * with the CSS Custom Highlight API, so the module's DOM is never modified.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { contextOf, locateQuote, mapText, passageHtml, rangeAt, selectionOffsets } from './anchoring'
import { addHighlight, highlightsOf, removeHighlight, setComment } from './store'

const props = defineProps<{
  /** The rendered prose (.prose); null while the module loads. */
  root: HTMLElement | null
  module: string
  /** Highlight to scroll to and open once it is found (from the notes page). */
  focus: string | null
}>()

/** Matches the three-column module layout in main.css. */
const WIDE_MIN = 1180
const CARD_SPACING = 10
const COMMENT_SAVE_MS = 500

const highlights = computed(() => highlightsOf(props.module))
const ranges = ref(new Map<string, Range>())
const activeId = ref<string | null>(null)
const draft = ref('')
const toolbar = ref<{ left: number; top: number; below: boolean } | null>(null)
const overlapped = ref<string[]>([])
const wide = ref(false)
const cardTops = ref(new Map<string, number>())
const marginEl = ref<HTMLElement | null>(null)
let saveTimer: ReturnType<typeof setTimeout> | undefined
let resize: ResizeObserver | undefined
let focused: string | null = null

const active = computed(() => highlights.value.find((h) => h.id === activeId.value) ?? null)
/** In the margin: every commented highlight, plus the one being edited. */
const marginCards = computed(() =>
  highlights.value.filter((h) => ranges.value.has(h.id) && (h.comment || h.id === activeId.value)),
)

const registry = () => ('highlights' in CSS ? CSS.highlights : null)

function paint() {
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
  if (props.root) {
    const map = mapText(props.root)
    for (const h of highlights.value) {
      const at = locateQuote(map.text, h.quote, h.prefix, h.suffix)
      const range = at >= 0 ? rangeAt(map, at, at + h.quote.length) : null
      if (range) next.set(h.id, range)
    }
  }
  ranges.value = next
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
  paint()
  void layout()
}

function removeSelected() {
  const ids = overlapped.value
  window.getSelection()?.removeAllRanges()
  toolbar.value = null
  ids.forEach(remove)
}

/** Which highlight is under a point, from the highlighted text's own rectangles (works in every browser). */
function highlightAt(x: number, y: number): string | null {
  for (const [id, range] of ranges.value)
    for (const rect of range.getClientRects())
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return id
  return null
}

function onRootClick(event: MouseEvent) {
  if (selectionInRoot() || (event.target as Element).closest('a, button, input, figure')) return
  const id = highlightAt(event.clientX, event.clientY)
  if (id) open(id)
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
  resize?.disconnect()
  registry()?.delete('annotation')
  registry()?.delete('annotation-active')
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
      <button v-if="overlapped.length" type="button" @click="removeSelected">Remove</button>
    </div>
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
          placeholder="Write a comment…"
          aria-label="Comment on the highlighted passage"
          @input="onDraftInput(($event.target as HTMLTextAreaElement).value)"
        ></textarea>
        <div class="annotation-buttons">
          <button type="button" class="annotation-remove" @click.stop="remove(h.id)">Delete</button>
          <button type="button" class="annotation-done" @click.stop="close">Done</button>
        </div>
      </template>
      <button v-else type="button" class="annotation-comment" :aria-label="`Edit comment: ${h.comment}`">
        {{ h.comment }}
      </button>
    </div>
  </aside>

  <Teleport to="body">
    <Transition name="sheet">
      <div v-if="active && !wide" class="annotation-sheet" role="dialog" aria-label="Comment on the passage">
        <p class="aside-title">Comment</p>
        <blockquote>{{ active.quote }}</blockquote>
        <textarea
          :value="draft"
          rows="2"
          maxlength="4000"
          placeholder="Write a comment…"
          aria-label="Comment on the highlighted passage"
          @input="onDraftInput(($event.target as HTMLTextAreaElement).value)"
        ></textarea>
        <div class="annotation-buttons">
          <button type="button" class="annotation-remove" @click="remove(active.id)">Delete highlight</button>
          <button type="button" class="annotation-done" @click="close">Done</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
