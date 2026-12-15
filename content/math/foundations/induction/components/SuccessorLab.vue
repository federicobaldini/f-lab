<script setup lang="ts">
/**
 * A set with a starting element and a successor map, drawn as arrows. The slider applies S repeatedly from 0 and
 * colours what is reached; the readout checks the three axioms and the recursion f(0) = 0, f(S(n)) = f(n) + 1.
 */
import { computed, ref } from 'vue'
import { Figure, Plane, PlaneArrow, Readout, Slider, vec2, type Vec2 } from '@/viz'
import { checkAxioms, reachedWithin, solveRecursion, structures, type SuccNode } from '../model'

const selected = ref('nat-loop')
const steps = ref(8)
const structure = computed(() => structures.find((s) => s.id === selected.value)!)
const reached = computed(() => reachedWithin(structure.value, steps.value))
const axioms = computed(() => checkAxioms(structure.value))
const recursion = computed(() => solveRecursion(structure.value))

const GAP = 0.27 // distance between an arrow's tip and the centre of a node
const byId = computed(() => new Map(structure.value.nodes.map((n) => [n.id, n])))

function between(a: Vec2, b: Vec2, shift: number) {
  const len = Math.hypot(b.x - a.x, b.y - a.y)
  const [ux, uy] = [(b.x - a.x) / len, (b.y - a.y) / len]
  const [sx, sy] = [-uy * shift, ux * shift]
  return { from: vec2(a.x + ux * GAP + sx, a.y + uy * GAP + sy), to: vec2(b.x - ux * GAP + sx, b.y - uy * GAP + sy) }
}

const arrows = computed(() =>
  structure.value.nodes.flatMap((n: SuccNode) => {
    const target = n.next === null ? null : byId.value.get(n.next)!
    const bad = recursion.value.conflict
    const main = {
      key: `${n.id}>`,
      ...between(n, target ?? vec2(n.x + 1, n.y), target?.next === n.id ? 0.12 : 0),
      lit: reached.value.has(n.id) && (target ? reached.value.has(target.id) : true),
      bad: bad?.from === n.id && bad.to === n.next,
    }
    return n.fromOutside ? [{ key: `>${n.id}`, ...between(vec2(n.x - 1, n.y), n, 0), lit: false, bad: false }, main] : [main]
  }),
)
const arrowColor = (a: { lit: boolean; bad: boolean }) => (a.bad ? 'var(--bad)' : a.lit ? 'var(--c1)' : 'var(--muted)')

const mark = (ok: boolean, yes: string, no: string) => ({ value: ok ? yes : no, emphasis: ok ? ('good' as const) : ('bad' as const) })
const rows = computed(() => {
  const a = axioms.value
  const r = recursion.value
  const c = r.conflict
  return [
    { tex: '\\text{P1: } 0\\ne S(n)', ...mark(a.zeroNotSuccessor, 'holds', 'fails: 0 is a successor') },
    { tex: '\\text{P2: } S\\text{ injective}', ...mark(a.injective, 'holds', 'fails: two arrows meet') },
    { tex: '\\text{P3: induction}', ...mark(a.induction, 'holds', 'fails: some elements are never reached') },
    {
      tex: 'f(0)=0,\\ f(S(n))=f(n)+1',
      ...mark(r.unique, 'exactly one f', r.exists ? 'many f: free on the unreached part' : `no f: impossible on the arrow ${c?.from} → ${c?.to}`),
    },
  ]
})
</script>

<template>
  <Figure>
    <div class="chips">
      <button v-for="s in structures" :key="s.id" class="chip" :class="{ active: selected === s.id }" type="button" @click="selected = s.id">{{ s.label }}</button>
    </div>
    <Plane :view="{ xMin: -0.9, xMax: 7.9, yMin: -1.75, yMax: 1.75 }" :grid="false" :ticks="false" :axes="false" :width="560" :label="`Successor structure: ${structure.label}. Reached from 0: ${[...reached].join(', ')}`">
      <template #default="{ X, Y }">
        <PlaneArrow v-for="a in arrows" :key="selected + a.key" :from="a.from" :to="a.to" :color="arrowColor(a)" :width="1.8" :head="8" />
        <g v-for="n in structure.nodes" :key="n.id" class="node" :class="{ reached: reached.has(n.id) }">
          <circle :cx="X(n.x)" :cy="Y(n.y)" r="14" />
          <text :x="X(n.x)" :y="Y(n.y) + 5" text-anchor="middle">{{ n.id }}</text>
        </g>
      </template>
    </Plane>
    <Readout :rows="rows" />
    <template #controls>
      <Slider v-model="steps" label="apply S up to" :min="0" :max="8" unit=" times" />
    </template>
    <template #caption>
      Each arrow goes from n to S(n), and arrows that leave the picture continue the same pattern. Set the slider to 0 and
      raise it: the coloured set is what is reached from 0. In the last two structures it contains 0 and is closed under S, but it is not
      everything, so induction fails. Every structure other than ℕ violates exactly one axiom, and in each of them the
      recursion in the last line of the table has no solution or more than one.
    </template>
  </Figure>
</template>

<style scoped>
.node circle {
  fill: var(--bg);
  stroke: var(--muted);
  stroke-width: 1.5;
}
.node text {
  fill: var(--ink-2);
  font-size: 14px;
}
.node.reached circle {
  fill: color-mix(in srgb, var(--c1) 18%, var(--bg));
  stroke: var(--c1);
  stroke-width: 2;
}
.node.reached text {
  fill: var(--ink);
}
</style>
