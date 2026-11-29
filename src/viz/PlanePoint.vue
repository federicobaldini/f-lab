<script setup lang="ts" generic="T extends Point">
/**
 * A draggable point bound with v-model (pointer, touch and keyboard: arrows, Shift = fine).
 * The model may be a real vector { x, y } or a complex number { re, im }; it is written back in the same shape.
 */
import { computed, inject, ref } from 'vue'
import { isVec2, like, PLANE, type Point, px, py } from './plane'

const props = withDefaults(
  defineProps<{ label?: string; color?: string; radius?: number; snap?: number; ariaLabel?: string; fixed?: boolean }>(),
  { color: 'var(--c1)', radius: 6.5, snap: 0, fixed: false },
)
const model = defineModel<T>({ required: true })
const ctx = inject(PLANE)!
const dragging = ref(false)

const x = computed(() => px(model.value))
const y = computed(() => py(model.value))
const valueText = computed(() =>
  isVec2(model.value) ? `(${x.value.toFixed(2)}, ${y.value.toFixed(2)})` : `${x.value.toFixed(2)} + ${y.value.toFixed(2)} i`,
)

function constrain(wx: number, wy: number): T {
  const v = ctx.view.value
  let cx = Math.min(v.xMax, Math.max(v.xMin, wx))
  let cy = Math.min(v.yMax, Math.max(v.yMin, wy))
  if (props.snap > 0) {
    cx = Math.round(cx / props.snap) * props.snap
    cy = Math.round(cy / props.snap) * props.snap
  }
  return like(model.value, cx, cy)
}
function onDown(e: PointerEvent) {
  if (props.fixed) return
  ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
  dragging.value = true
}
function onMove(e: PointerEvent) {
  if (!dragging.value) return
  const w = ctx.toWorld(e.clientX, e.clientY)
  model.value = constrain(w.x, w.y)
}
function onUp() {
  dragging.value = false
}
function onKey(e: KeyboardEvent) {
  if (props.fixed) return
  const step = (e.shiftKey ? 0.01 : 0.1) * (props.snap || 1)
  const d: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }
  const delta = d[e.key]
  if (!delta) return
  e.preventDefault()
  model.value = constrain(x.value + delta[0], y.value + delta[1])
}
</script>

<template>
  <g
    class="plane-point"
    :class="{ dragging, fixed }"
    :tabindex="fixed ? -1 : 0"
    role="slider"
    :aria-label="ariaLabel ?? label ?? 'point'"
    :aria-valuetext="valueText"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
    @keydown="onKey"
  >
    <circle class="hit" :cx="ctx.X(x)" :cy="ctx.Y(y)" r="18" />
    <circle class="dot" :cx="ctx.X(x)" :cy="ctx.Y(y)" :r="radius" :style="{ fill: color }" />
    <text v-if="label" class="plane-label" :x="ctx.X(x) + 10" :y="ctx.Y(y) - 10">{{ label }}</text>
  </g>
</template>
