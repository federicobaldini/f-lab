<script setup lang="ts">
/**
 * A relation on {1,…,6} as a toggle grid. The readout checks reflexivity, symmetry, transitivity, antisymmetry
 * and totality, and marks a witness for the selected property when it fails. When R is an equivalence relation
 * its cells are tinted by class, and the classes are listed: they form a partition. "Generate" replaces R by the
 * smallest equivalence relation containing it.
 */
import { computed, ref } from 'vue'
import { copyRelation, type Relation, sameRelation } from '@/numerics/relation'
import { Figure, Readout, RelationGrid, Tex } from '@/viz'
import {
  antisymmetricFailure,
  classes,
  equivalenceClosure,
  isEquivalence,
  kindOf,
  reflexiveFailure,
  relationLabPresets,
  symmetricFailure,
  totalFailure,
  transitiveFailure,
} from '../model'

const R = ref<Relation>([])
const selected = ref('mod3')
function load(id: string) {
  const p = relationLabPresets.find((q) => q.id === id)
  if (!p) return
  selected.value = id
  R.value = copyRelation(p.R)
}
load('mod3')
const preset = computed(() => relationLabPresets.find((q) => q.id === selected.value))
const edited = computed(() => !preset.value || !sameRelation(preset.value.R, R.value))

function toggle(x: number, y: number) {
  const row = R.value[x]
  if (row) row[y] = !row[y]
}
function generate() {
  R.value = equivalenceClosure(R.value)
}

type Prop = 'refl' | 'sym' | 'trans' | 'anti'
const prop = ref<Prop>('trans')
const name = (x: number) => String(x + 1)

const fails = computed(() => ({
  refl: reflexiveFailure(R.value),
  sym: symmetricFailure(R.value),
  trans: transitiveFailure(R.value),
  anti: antisymmetricFailure(R.value),
  total: totalFailure(R.value),
}))

/** Cells to mark for the selected property: green cells are present, red cells are the missing (or offending) ones. */
const marks = computed(() => {
  const m = new Map<string, 'good' | 'bad'>()
  const k = (x: number, y: number) => `${x},${y}`
  const f = fails.value
  if (prop.value === 'refl' && f.refl !== null) m.set(k(f.refl, f.refl), 'bad')
  if (prop.value === 'sym' && f.sym) {
    const [x, y] = f.sym
    m.set(k(x, y), 'good')
    m.set(k(y, x), 'bad')
  }
  if (prop.value === 'trans' && f.trans) {
    const [x, y, z] = f.trans
    m.set(k(x, y), 'good')
    m.set(k(y, z), 'good')
    m.set(k(x, z), 'bad')
  }
  if (prop.value === 'anti' && f.anti) {
    const [x, y] = f.anti
    m.set(k(x, y), 'bad')
    m.set(k(y, x), 'bad')
  }
  return m
})
const mark = (x: number, y: number) => marks.value.get(`${x},${y}`)

const equivalence = computed(() => isEquivalence(R.value))
const cls = computed(() => (equivalence.value ? classes(R.value) : []))
const palette = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--ink-2)']
const classColour = (i: number) => palette[i % palette.length]!
const tint = (x: number) => {
  if (!equivalence.value) return undefined
  const i = cls.value.findIndex((c) => c.includes(x))
  return i === -1 ? undefined : classColour(i)
}

const yesNo = (failed: unknown, witness: string) => (failed === null ? { value: 'yes', emphasis: 'good' as const } : { value: `no: ${witness}`, emphasis: 'bad' as const })
const rows = computed(() => {
  const f = fails.value
  return [
    { tex: '\\text{reflexive}', ...yesNo(f.refl, f.refl !== null ? `not ${name(f.refl)} R ${name(f.refl)}` : '') },
    { tex: '\\text{symmetric}', ...yesNo(f.sym, f.sym ? `${name(f.sym[0])} R ${name(f.sym[1])}, not ${name(f.sym[1])} R ${name(f.sym[0])}` : '') },
    {
      tex: '\\text{transitive}',
      ...yesNo(f.trans, f.trans ? `${name(f.trans[0])} R ${name(f.trans[1])} R ${name(f.trans[2])}, not ${name(f.trans[0])} R ${name(f.trans[2])}` : ''),
    },
    { tex: '\\text{antisymmetric}', ...yesNo(f.anti, f.anti ? `${name(f.anti[0])} R ${name(f.anti[1])} R ${name(f.anti[0])}` : '') },
    { tex: '\\text{total}', ...yesNo(f.total, f.total ? `${name(f.total[0])}, ${name(f.total[1])} incomparable` : '') },
  ]
})
const kind = computed(() => kindOf(R.value))
const properties: { id: Prop; label: string }[] = [
  { id: 'refl', label: 'reflexive' },
  { id: 'sym', label: 'symmetric' },
  { id: 'trans', label: 'transitive' },
  { id: 'anti', label: 'antisymmetric' },
]
</script>

<template>
  <Figure>
    <div class="chips">
      <span class="muted chip-label">R(x, y):</span>
      <button v-for="p in relationLabPresets" :key="p.id" class="chip" :class="{ active: selected === p.id && !edited }" type="button" @click="load(p.id)">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <div class="two">
      <div>
        <RelationGrid :relation="R" :mark="mark" :tint="tint" label="Relation R on {1,…,6}; press a cell to toggle it" @toggle="toggle" />
        <div class="chips actions">
          <button class="chip" type="button" :disabled="equivalence" @click="generate">generate the equivalence relation</button>
        </div>
      </div>
      <div>
        <Readout :rows="rows" />
        <p class="verdict">
          <strong>{{ kind === 'neither' ? 'Neither an equivalence relation nor a partial order.' : `A${kind === 'equivalence relation' ? 'n' : ''} ${kind}.` }}</strong>
          <template v-if="equivalence">
            Its classes form a partition:
            <span v-for="(c, i) in cls" :key="i" class="block" :style="{ borderColor: classColour(i) }">{{ '{' + c.map(name).join(', ') + '}' }}</span>
          </template>
        </p>
        <p class="muted note">{{ preset && !edited ? preset.note : 'Edited relation. Pick a preset to restore one.' }}</p>
      </div>
    </div>
    <template #controls>
      <div class="chips">
        <span class="muted chip-label">mark a witness against:</span>
        <button v-for="p in properties" :key="p.id" class="chip" :class="{ active: prop === p.id }" type="button" @click="prop = p.id">{{ p.label }}</button>
      </div>
    </template>
    <template #caption>
      Row x, column y: a dot means x R y. Press a cell to toggle it. When R is an equivalence relation, cells are
      coloured by class and each row is the class of its x. Any two rows are then either equal or share no dot, which is
      why the classes form a partition. Select <Tex tex="|x-y|\le1" /> (“close to”) and mark transitivity: the green cells are present and the
      red one is missing. Then press “generate” to add the pairs that transitivity forces.
    </template>
  </Figure>
</template>

<style scoped>
.chip-label {
  font-size: 0.8rem;
  align-self: center;
}
.actions {
  justify-content: center;
  margin-top: 0.5rem;
}
.chip:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.verdict {
  margin: 0.8rem 0 0.4rem;
  font-size: 0.9rem;
}
.block {
  display: inline-block;
  margin: 0.15rem 0.25rem 0 0;
  padding: 0 0.35rem;
  border: 2px solid;
  border-radius: 6px;
  font-family: var(--font-ui);
  font-size: 0.85rem;
}
.note {
  margin: 0;
  font-size: 0.85rem;
}
</style>
