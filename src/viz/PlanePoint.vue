<script setup lang="ts">
/** A draggable point bound with v-model (pointer, touch and keyboard: arrows, Shift = fine). */
import { inject, ref } from 'vue'
import { c, type C } from '@/numerics/complex'
import { PLANE } from './plane'

const props = withDefaults(
  defineProps<{ label?: string; color?: string; radius?: number; snap?: number; ariaLabel?: string; fixed?: boolean }>(),
  { color: 'var(--c1)', radius: 6.5, snap: 0, fixed: false },
)
const model = defineModel<C>({ required: true })
const ctx = inject(PLANE)!
const dragging = ref(false)

function constrain(z: C): C {
  const v = ctx.view.value
  let re = Math.min(v.xMax, Math.max(v.xMin, z.re))
  let im = Math.min(v.yMax, Math.max(v.yMin, z.im))
  if (props.snap > 0) {
    re = Math.round(re / props.snap) * props.snap
    im = Math.round(im / props.snap) * props.snap
  }
  return c(re, im)
}
function onDown(e: PointerEvent) {
  if (props.fixed) return
  ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
  dragging.value = true
}
function onMove(e: PointerEvent) {
  if (dragging.value) model.value = constrain(ctx.toWorld(e.clientX, e.clientY))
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
  model.value = constrain(c(model.value.re + delta[0], model.value.im + delta[1]))
}
</script>

<template>
  <g
    class="plane-point"
    :class="{ dragging, fixed }"
    :tabindex="fixed ? -1 : 0"
    role="slider"
    :aria-label="ariaLabel ?? label ?? 'point'"
    :aria-valuetext="`${model.re.toFixed(2)} + ${model.im.toFixed(2)} i`"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
    @keydown="onKey"
  >
    <circle class="hit" :cx="ctx.X(model.re)" :cy="ctx.Y(model.im)" r="18" />
    <circle class="dot" :cx="ctx.X(model.re)" :cy="ctx.Y(model.im)" :r="radius" :style="{ fill: color }" />
    <text v-if="label" class="plane-label" :x="ctx.X(model.re) + 10" :y="ctx.Y(model.im) - 10">{{ label }}</text>
  </g>
</template>
