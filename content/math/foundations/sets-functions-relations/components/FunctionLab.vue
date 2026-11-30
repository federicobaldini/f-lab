<script setup lang="ts">
/**
 * A map f: A → B between small finite sets as an arrow diagram. Each element of A takes the colour of its image,
 * so the fibres f⁻¹({b}) appear as colour groups. Readouts tie injectivity to "every fibre has at most one
 * element" and to a left inverse, surjectivity to "every fibre is nonempty" and to a right inverse; the chosen
 * inverse can be drawn and the identities g ∘ f = id_A, f ∘ s = id_B are checked live.
 */
import { computed, ref } from 'vue'
import { Figure, Plane, PlaneArrow, Readout, Slider, vec2, type Vec2, type View } from '@/viz'
import {
  aName,
  bName,
  collision,
  compose,
  type FiniteMap,
  fibres,
  image,
  isIdentity,
  leftInverse,
  mapPresets,
  missed,
  rightInverse,
} from '../model'

const F = ref<FiniteMap>({ n: 3, f: [] })
const selected = ref('mod3')
function load(id: string) {
  const p = mapPresets.find((q) => q.id === id)
  if (!p) return
  selected.value = id
  F.value = { n: p.F.n, f: [...p.F.f] }
}
load('mod3')
const edited = computed(() => {
  const p = mapPresets.find((q) => q.id === selected.value)
  return !p || p.F.n !== F.value.n || p.F.f.join() !== F.value.f.join()
})
const note = computed(() => (edited.value ? 'Edited map. Pick a preset to restore one.' : mapPresets.find((q) => q.id === selected.value)!.note))

const m = computed({
  get: () => F.value.f.length,
  set: (k: number) => {
    const f = F.value.f.slice(0, k)
    while (f.length < k) f.push(0)
    F.value = { n: F.value.n, f }
  },
})
const n = computed({
  get: () => F.value.n,
  set: (k: number) => (F.value = { n: k, f: F.value.f.map((b) => Math.min(b, k - 1)) }),
})
function cycle(a: number) {
  const f = [...F.value.f]
  f[a] = (f[a]! + 1) % F.value.n
  F.value = { n: F.value.n, f }
}

type Mode = 'f' | 'g' | 's'
const mode = ref<Mode>('f')
const g = computed(() => leftInverse(F.value))
const s = computed(() => rightInverse(F.value))
const coll = computed(() => collision(F.value))
const gap = computed(() => missed(F.value))
const img = computed(() => image(F.value))
/** The mode actually drawn: an inverse that does not exist falls back to f. */
const shown = computed<Mode>(() => ((mode.value === 'g' && !g.value) || (mode.value === 's' && !s.value) ? 'f' : mode.value))

// ── geometry ──
const MAX = 6
const GAP = 0.6
const view: View = { xMin: -1.7, xMax: 1.7, yMin: -0.45, yMax: (MAX - 1) * GAP + 0.65 }
const mid = ((MAX - 1) * GAP) / 2
const pos = (i: number, k: number, x: number): Vec2 => vec2(x, mid - (i - (k - 1) / 2) * GAP)
const A = (a: number) => pos(a, m.value, -1)
const B = (b: number) => pos(b, n.value, 1)
/** Shorten a segment at both ends so arrows stop at the dots. */
function trim(p: Vec2, q: Vec2, r = 0.1): [Vec2, Vec2] {
  const d = Math.hypot(q.x - p.x, q.y - p.y) || 1
  const ux = (q.x - p.x) / d
  const uy = (q.y - p.y) / d
  return [vec2(p.x + ux * r, p.y + uy * r), vec2(q.x - ux * r, q.y - uy * r)]
}
const palette = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--ink-2)']
const colour = (b: number) => palette[b % palette.length]!

const fArrows = computed(() => F.value.f.map((b, a) => ({ key: `f${a}`, ends: trim(A(a), B(b)), color: colour(b) })))
const invArrows = computed(() => {
  const h = shown.value === 'g' ? g.value : shown.value === 's' ? s.value : null
  if (!h) return []
  return h.f.map((a, b) => {
    const arbitrary = shown.value === 'g' && !img.value.includes(b)
    // Offset the return arrows slightly so they do not sit on top of f's arrows.
    const [p, q] = trim(B(b), A(a))
    const off = (v: Vec2) => vec2(v.x, v.y + 0.07)
    return { key: `h${b}`, ends: [off(p), off(q)] as [Vec2, Vec2], color: arbitrary ? 'var(--muted)' : 'var(--ink)', arbitrary }
  })
})

const fib = computed(() => fibres(F.value))
const rows = computed(() => {
  const gf = g.value ? isIdentity(compose(g.value, F.value)) : false
  const fs = s.value ? isIdentity(compose(F.value, s.value)) : false
  return [
    { tex: '\\max_b |f^{-1}(b)|', value: String(Math.max(0, ...fib.value.map((p) => p.length))) },
    {
      tex: 'f \\text{ injective}',
      value: coll.value ? `no: f⁻¹(${bName(F.value.f[coll.value[0]!]!)}) = {${coll.value.map(aName).join(', ')}}` : 'yes',
      emphasis: coll.value ? ('bad' as const) : ('good' as const),
    },
    {
      tex: 'f \\text{ surjective}',
      value: gap.value === null ? 'yes' : `no: f⁻¹(${bName(gap.value)}) = ∅`,
      emphasis: gap.value === null ? ('good' as const) : ('bad' as const),
    },
    { tex: 'g\\circ f = \\mathrm{id}_A', value: g.value ? (gf ? 'holds' : 'fails') : 'no left inverse', emphasis: g.value && gf ? ('good' as const) : ('bad' as const) },
    { tex: 'f\\circ s = \\mathrm{id}_B', value: s.value ? (fs ? 'holds' : 'fails') : 'no right inverse', emphasis: s.value && fs ? ('good' as const) : ('bad' as const) },
    { tex: '|A/{\\sim_f}| = |f[A]|', value: String(img.value.length) },
  ]
})
const label = computed(
  () =>
    `Arrow diagram of a map from A = {${Array.from({ length: m.value }, (_, a) => aName(a)).join(', ')}} to B = {${Array.from({ length: n.value }, (_, b) => bName(b)).join(', ')}}: ` +
    F.value.f.map((b, a) => `${aName(a)} ↦ ${bName(b)}`).join(', '),
)
</script>

<template>
  <Figure>
    <div class="chips">
      <button v-for="p in mapPresets" :key="p.id" class="chip" :class="{ active: selected === p.id && !edited }" type="button" @click="load(p.id)">
        {{ p.label }}
      </button>
    </div>
    <div class="two">
      <div>
        <Plane :view="view" :grid="false" :ticks="false" :axes="false" :width="340" :label="label">
          <template #default="{ X, Y }">
            <text :x="X(-1)" :y="Y(view.yMax) + 14" text-anchor="middle" class="set-name">A</text>
            <text :x="X(1)" :y="Y(view.yMax) + 14" text-anchor="middle" class="set-name">B</text>
            <g :opacity="shown === 'f' ? 1 : 0.22">
              <PlaneArrow v-for="ar in fArrows" :key="ar.key" :from="ar.ends[0]" :to="ar.ends[1]" :color="ar.color" :width="1.6" :head="7" />
            </g>
            <PlaneArrow v-for="ar in invArrows" :key="ar.key" :from="ar.ends[0]" :to="ar.ends[1]" :color="ar.color" :width="ar.arbitrary ? 1 : 1.6" :head="7" />
            <template v-for="(b, a) in F.f" :key="'a' + a">
              <circle :cx="X(A(a).x)" :cy="Y(A(a).y)" r="7" :fill="colour(b)" />
              <text :x="X(A(a).x) - 14" :y="Y(A(a).y) + 4" text-anchor="end" class="el">{{ aName(a) }}</text>
            </template>
            <template v-for="b in n" :key="'b' + b">
              <circle
                :cx="X(B(b - 1).x)"
                :cy="Y(B(b - 1).y)"
                r="7"
                :fill="img.includes(b - 1) ? colour(b - 1) : 'var(--bg)'"
                :stroke="img.includes(b - 1) ? 'none' : 'var(--bad)'"
                stroke-width="2"
              />
              <text :x="X(B(b - 1).x) + 14" :y="Y(B(b - 1).y) + 4" class="el">{{ bName(b - 1) }}</text>
            </template>
          </template>
        </Plane>
      </div>
      <div>
        <Readout :rows="rows" />
        <p class="muted note">{{ note }}</p>
      </div>
    </div>
    <template #controls>
      <Slider v-model="m" label="|A|" :min="1" :max="6" />
      <Slider v-model="n" label="|B|" :min="1" :max="6" />
      <div class="chips">
        <span class="muted chip-label">f (press to change):</span>
        <button v-for="(b, a) in F.f" :key="a" class="chip" type="button" :aria-label="`f(${aName(a)}) = ${bName(b)}; press to change`" @click="cycle(a)">
          f({{ aName(a) }}) = {{ bName(b) }}
        </button>
      </div>
      <div class="chips">
        <span class="muted chip-label">draw:</span>
        <button class="chip" :class="{ active: shown === 'f' }" type="button" @click="mode = 'f'">f</button>
        <button class="chip" :class="{ active: shown === 'g' }" type="button" :disabled="!g" @click="mode = 'g'">left inverse g</button>
        <button class="chip" :class="{ active: shown === 's' }" type="button" :disabled="!s" @click="mode = 's'">right inverse s</button>
      </div>
    </template>
    <template #caption>
      Each element of A has the colour of its image, so a colour group in A is a fibre
      f⁻¹(b). An element of B circled in red has an empty fibre. Press the f(…) buttons to change the map. A left
      inverse exists exactly when no two elements of A share a colour, and a right inverse exactly when no element of B
      is circled. Draw either one to see how it is built: g sends each image back (grey arrows are arbitrary), and s
      picks one element from each fibre. With the preset |A| > |B|, try to make f injective.
    </template>
  </Figure>
</template>

<style scoped>
.set-name {
  font-size: 14px;
  font-weight: 600;
  fill: var(--ink);
}
.el {
  font-size: 12px;
  fill: var(--ink-2);
}
.chip-label {
  font-size: 0.8rem;
  align-self: center;
}
.chip:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.note {
  margin: 0.6rem 0 0;
  font-size: 0.85rem;
}
</style>
