<script setup lang="ts">
/**
 * Phase portrait (domain colouring) of an expression f(z), rendered in a Web Worker by WASM.
 * Pan by dragging, zoom with the wheel / pinch / +,−; arrow keys pan.
 * Low resolution while interacting, full resolution once idle.
 * The `overlay` slot is an SVG in CSS pixels with scoped { X, Y } world→screen maps.
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { c, type C } from '@/numerics/complex'
import { domainColoringWorker, flagBits, type PortraitOptions, type PortraitView } from './client'

const props = withDefaults(
  defineProps<{
    expr: string
    options?: PortraitOptions
    gridStep?: number
    /** height / width of the canvas */
    aspect?: number
    interactive?: boolean
    label?: string
  }>(),
  { options: () => ({ modulus: true }), gridStep: 0.5, aspect: 0.75, interactive: true, label: 'Phase portrait' },
)
const view = defineModel<PortraitView>('view', { default: () => ({ cx: 0, cy: 0, span: 6 }) })
const emit = defineEmits<{ error: [message: string | null]; hover: [sample: { z: C; w: C } | null] }>()

const host = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const size = ref({ w: 0, h: 0 })
const busy = ref(false)

const rect = computed<[number, number, number, number]>(() => {
  const { cx, cy, span } = view.value
  const hw = span / 2
  const hh = hw * props.aspect
  return [cx - hw, cx + hw, cy - hh, cy + hh]
})
const X = (x: number) => ((x - rect.value[0]) / (rect.value[1] - rect.value[0])) * size.value.w
const Y = (y: number) => ((rect.value[3] - y) / (rect.value[3] - rect.value[2])) * size.value.h

// ── rendering ──────────────────────────────────────────────────────────────
let generation = 0
let frame = 0
let idleTimer: ReturnType<typeof setTimeout> | undefined
let interacting = false

async function draw(quality: number) {
  const el = canvas.value
  if (!el || size.value.w === 0) return
  const gen = ++generation
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const W = Math.max(1, Math.round(size.value.w * dpr * quality))
  const H = Math.max(1, Math.round(size.value.h * dpr * quality))
  busy.value = true
  try {
    const px = await domainColoringWorker().render(props.expr, W, H, rect.value, flagBits(props.options), props.gridStep)
    if (gen !== generation) return
    el.width = W
    el.height = H
    el.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(px.buffer as ArrayBuffer, px.byteOffset, px.byteLength), W, H), 0, 0)
    emit('error', null)
  } catch (e) {
    if (gen === generation) emit('error', e instanceof Error ? e.message : String(e))
  } finally {
    if (gen === generation) busy.value = false
  }
}

function schedule() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => draw(interacting ? 0.5 : 1))
}
function interaction() {
  interacting = true
  clearTimeout(idleTimer)
  idleTimer = setTimeout(() => {
    interacting = false
    schedule()
  }, 140)
}

watch(() => [props.expr, rect.value, props.options.modulus, props.options.phaseLines, props.options.grid, props.gridStep], schedule)

let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(([entry]) => {
    const box = entry!.contentRect
    size.value = { w: box.width, h: box.height }
    schedule()
  })
  observer.observe(host.value!)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
  clearTimeout(idleTimer)
})

// ── interaction ────────────────────────────────────────────────────────────
const pointers = new Map<number, { x: number; y: number }>()
let pinchDistance = 0

function worldAt(clientX: number, clientY: number): C {
  const b = host.value!.getBoundingClientRect()
  const [x0, x1, y0, y1] = rect.value
  return c(x0 + ((clientX - b.left) / b.width) * (x1 - x0), y1 - ((clientY - b.top) / b.height) * (y1 - y0))
}
function zoomAbout(p: C, factor: number) {
  const v = view.value
  const span = Math.min(1e6, Math.max(1e-9, v.span * factor))
  const f = span / v.span
  view.value = { cx: p.re + (v.cx - p.re) * f, cy: p.im + (v.cy - p.im) * f, span }
  interaction()
}
function onDown(e: PointerEvent) {
  if (!props.interactive) return
  host.value!.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()]
    pinchDistance = Math.hypot(a!.x - b!.x, a!.y - b!.y)
  }
}
let hoverPending = false
function onMove(e: PointerEvent) {
  const prev = pointers.get(e.pointerId)
  if (props.interactive && prev) {
    if (pointers.size === 1) {
      const k = view.value.span / size.value.w
      view.value = { ...view.value, cx: view.value.cx - (e.clientX - prev.x) * k, cy: view.value.cy + (e.clientY - prev.y) * k }
      interaction()
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]
      const d = Math.hypot(a!.x - b!.x, a!.y - b!.y)
      if (pinchDistance > 0 && d > 0) zoomAbout(worldAt((a!.x + b!.x) / 2, (a!.y + b!.y) / 2), pinchDistance / d)
      pinchDistance = d
    }
  }
  if (!hoverPending) {
    hoverPending = true
    const z = worldAt(e.clientX, e.clientY)
    domainColoringWorker()
      .evaluate(props.expr, z.re, z.im)
      .then(([re, im]) => emit('hover', { z, w: c(re, im) }))
      .catch(() => emit('hover', null))
      .finally(() => (hoverPending = false))
  }
}
function onUp(e: PointerEvent) {
  pointers.delete(e.pointerId)
  pinchDistance = 0
}
function onWheel(e: WheelEvent) {
  if (!props.interactive) return
  e.preventDefault()
  zoomAbout(worldAt(e.clientX, e.clientY), Math.exp(e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)))
}
function onKey(e: KeyboardEvent) {
  if (!props.interactive) return
  const v = view.value
  const k = v.span * 0.08
  const moves: Record<string, () => void> = {
    ArrowLeft: () => (view.value = { ...v, cx: v.cx - k }),
    ArrowRight: () => (view.value = { ...v, cx: v.cx + k }),
    ArrowUp: () => (view.value = { ...v, cy: v.cy + k }),
    ArrowDown: () => (view.value = { ...v, cy: v.cy - k }),
    '+': () => zoomAbout(c(v.cx, v.cy), 1 / 1.25),
    '=': () => zoomAbout(c(v.cx, v.cy), 1 / 1.25),
    '-': () => zoomAbout(c(v.cx, v.cy), 1.25),
  }
  const act = moves[e.key]
  if (act) {
    e.preventDefault()
    act()
    interaction()
  }
}
</script>

<template>
  <div
    ref="host"
    class="domain-coloring"
    :class="{ interactive, busy }"
    :style="{ aspectRatio: `${1 / aspect}` }"
    :tabindex="interactive ? 0 : -1"
    role="img"
    :aria-label="`${label}: f(z) = ${expr}`"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
    @pointerleave="emit('hover', null)"
    @wheel="onWheel"
    @keydown="onKey"
  >
    <canvas ref="canvas" />
    <svg v-if="$slots.overlay && size.w > 0" class="overlay" :viewBox="`0 0 ${size.w} ${size.h}`">
      <slot name="overlay" :X="X" :Y="Y" />
    </svg>
  </div>
</template>
