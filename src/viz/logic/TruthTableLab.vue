<script setup lang="ts">
/**
 * Truth-table laboratory. The reader types formulas (or picks a preset) and the table decides one of two questions:
 * - consequence: do the premises entail the conclusion? Rows with all premises true are shaded; a row among them
 *   with a false conclusion is a counterexample and is marked.
 * - equivalence: do two formulas have the same truth table? Rows where they differ are marked.
 * The logic is in `@/numerics/logic`; this component only renders.
 */
import { computed, ref, useId, watch } from 'vue'
import { counterexamples, type Formula, v as variable, isContradiction, isTautology, LogicParseError, negate, parseFormula, toTex, truthTable, variables } from '@/numerics/logic'
import Figure from '../Figure.vue'
import Tex from '../Tex.vue'
import { LAB_MAX_VARIABLES, type LogicLabPreset } from './presets'

const props = defineProps<{ presets: LogicLabPreset[]; label: string }>()

const uid = useId()
const selected = ref(props.presets[0]!.id)
const preset = computed<LogicLabPreset>(() => props.presets.find((p) => p.id === selected.value) ?? props.presets[0]!)
const mode = computed(() => preset.value.kind)

// Editable sources. In consequence mode: premises + conclusion; in equivalence mode: [left, right].
const premiseSrc = ref<string[]>([])
const conclusionSrc = ref('')
const leftSrc = ref('')
const rightSrc = ref('')
function load(p: LogicLabPreset) {
  if (p.kind === 'consequence') {
    premiseSrc.value = [...p.premises]
    conclusionSrc.value = p.conclusion
  } else {
    leftSrc.value = p.left
    rightSrc.value = p.right
  }
}
watch(preset, load, { immediate: true })

type Parsed = { ok: true; f: Formula } | { ok: false; error: string }
function parse(src: string): Parsed {
  try {
    return { ok: true, f: parseFormula(src) }
  } catch (e) {
    if (e instanceof LogicParseError) return { ok: false, error: `${e.message} (at character ${e.position + 1})` }
    throw e
  }
}

const columns = computed(() =>
  mode.value === 'consequence'
    ? [...premiseSrc.value.map((s, i) => ({ key: `P${i + 1}`, src: s })), { key: 'C', src: conclusionSrc.value }]
    : [
        { key: 'A', src: leftSrc.value },
        { key: 'B', src: rightSrc.value },
      ],
)
const parsed = computed(() => columns.value.map((c) => ({ ...c, p: parse(c.src) })))
const formulas = computed(() => (parsed.value.every((c) => c.p.ok) ? parsed.value.map((c) => (c.p as { f: Formula }).f) : null))
const tooMany = computed(() => (formulas.value ? variables(...formulas.value).length > LAB_MAX_VARIABLES : false))
const table = computed(() => (formulas.value && !tooMany.value ? truthTable(formulas.value) : null))

/** Per-row state: 'live' (premises all true), 'bad' (counterexample / disagreement), or ''. */
const rowState = computed(() => {
  const t = table.value
  if (!t) return []
  return t.rows.map(({ values }) => {
    if (mode.value === 'equivalence') return values[0] === values[1] ? '' : 'bad'
    const premisesTrue = values.slice(0, -1).every(Boolean)
    if (!premisesTrue) return ''
    return values[values.length - 1] ? 'live' : 'bad'
  })
})

const verdict = computed(() => {
  const fs = formulas.value
  if (!fs || !table.value) return null
  const n = table.value.rows.length
  if (mode.value === 'consequence') {
    const premises = fs.slice(0, -1)
    const conclusion = fs[fs.length - 1]!
    const live = rowState.value.filter((s) => s !== '').length
    const bad = counterexamples(premises, conclusion)
    if (bad.length === 0)
      return {
        good: true,
        text:
          live === 0
            ? `Valid, vacuously: no row makes all the premises true, so no row can refute the argument.`
            : live === 1
              ? `Valid: in the only row where every premise is true, the conclusion is true too.`
              : `Valid: in each of the ${live} rows where every premise is true, the conclusion is true too.`,
      }
    const row = bad[0]!
    const assignment = Object.entries(row)
      .map(([k, b]) => `${k} = ${b ? 'T' : 'F'}`)
      .join(', ')
    return { good: false, text: `Invalid: ${assignment} makes every premise true and the conclusion false${bad.length > 1 ? ` (${bad.length} such rows)` : ''}.` }
  }
  const diff = rowState.value.filter((s) => s === 'bad').length
  return diff === 0
    ? { good: true, text: `Equivalent: the two columns agree in all ${n} rows.` }
    : { good: false, text: `Not equivalent: the columns differ in ${diff} of ${n} rows (marked).` }
})

const kindOf = (f: Formula) => (isTautology(f) ? 'a tautology' : isContradiction(f) ? 'a contradiction' : 'contingent')
const extra = computed(() => {
  const fs = formulas.value
  if (!fs || !table.value || mode.value !== 'equivalence') return null
  const [a, b] = fs as [Formula, Formula]
  return { negA: toTex(negate(a)), kindA: kindOf(a), kindB: kindOf(b) }
})

function addPremise() {
  if (premiseSrc.value.length < 4) premiseSrc.value.push('p')
}
function removePremise(i: number) {
  premiseSrc.value.splice(i, 1)
}
const tf = (b: boolean | undefined) => (b ? 'T' : 'F')
const headerTex = (i: number) => {
  const c = parsed.value[i]
  return c?.p.ok ? toTex(c.p.f) : '?'
}
</script>

<template>
  <Figure>
    <div class="chips">
      <button v-for="p in presets" :key="p.id" class="chip" :class="{ active: selected === p.id }" type="button" @click="selected = p.id">
        {{ p.label }}
      </button>
    </div>

    <div class="inputs">
      <template v-if="mode === 'consequence'">
        <div v-for="(_, i) in premiseSrc" :key="'p' + i" class="row">
          <label class="control-label" :for="`${uid}-p${i}`">premise {{ i + 1 }}</label>
          <input :id="`${uid}-p${i}`" v-model="premiseSrc[i]" class="text-input" :class="{ invalid: !parsed[i]?.p.ok }" spellcheck="false" autocomplete="off" />
          <button class="btn small" type="button" :aria-label="`remove premise ${i + 1}`" @click="removePremise(i)">×</button>
        </div>
        <div class="row">
          <label class="control-label" :for="`${uid}-c`">conclusion</label>
          <input :id="`${uid}-c`" v-model="conclusionSrc" class="text-input" :class="{ invalid: !parsed[parsed.length - 1]?.p.ok }" spellcheck="false" autocomplete="off" />
          <button v-if="premiseSrc.length < 4" class="btn small" type="button" @click="addPremise">+ premise</button>
        </div>
      </template>
      <template v-else>
        <div class="row">
          <label class="control-label" :for="`${uid}-a`">A</label>
          <input :id="`${uid}-a`" v-model="leftSrc" class="text-input" :class="{ invalid: !parsed[0]?.p.ok }" spellcheck="false" autocomplete="off" />
        </div>
        <div class="row">
          <label class="control-label" :for="`${uid}-b`">B</label>
          <input :id="`${uid}-b`" v-model="rightSrc" class="text-input" :class="{ invalid: !parsed[1]?.p.ok }" spellcheck="false" autocomplete="off" />
        </div>
      </template>
      <p class="hint">Type <code>~</code> for ¬, <code>&amp;</code> for ∧, <code>|</code> for ∨, <code>-&gt;</code> for →, <code>&lt;-&gt;</code> for ↔; variables are lowercase names.</p>
      <template v-for="c in parsed" :key="'e' + c.key">
        <p v-if="!c.p.ok" class="error-text">{{ c.key }}: {{ c.p.error }}</p>
      </template>
      <p v-if="tooMany" class="error-text">At most {{ LAB_MAX_VARIABLES }} different variables ({{ 2 ** LAB_MAX_VARIABLES }} rows).</p>
    </div>

    <div v-if="table" class="table-wrap">
      <table class="tt" :aria-label="label">
        <thead>
          <tr>
            <th v-for="name in table.vars" :key="name" scope="col" class="var"><Tex :tex="toTex(variable(name))" /></th>
            <th v-for="(c, i) in parsed" :key="c.key" scope="col" :class="{ sep: i === 0, concl: mode === 'consequence' && i === parsed.length - 1 }">
              <span class="key">{{ c.key }}</span>
              <Tex :tex="headerTex(i)" />
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, k) in table.rows" :key="k" :class="rowState[k]">
            <td v-for="name in table.vars" :key="name" class="var" :class="r.valuation[name] ? 't' : 'f'">{{ tf(r.valuation[name]) }}</td>
            <td v-for="(b, i) in r.values" :key="i" :class="[b ? 't' : 'f', { sep: i === 0, concl: mode === 'consequence' && i === r.values.length - 1 }]">{{ tf(b) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="verdict" class="verdict">
      <p>
        <strong :class="verdict.good ? 'good' : 'bad'">{{ verdict.text }}</strong>
      </p>
      <p v-if="extra" class="muted">
        A is {{ extra.kindA }}, B is {{ extra.kindB }}. The negation of A, with ¬ pushed inward: <Tex :tex="`\\lnot A \\equiv ${extra.negA}`" />
      </p>
      <p v-if="preset.note" class="muted">{{ preset.note }}</p>
    </div>

    <template #caption><slot name="caption" /></template>
  </Figure>
</template>

<style scoped>
.inputs {
  display: grid;
  gap: 0.45rem;
}
.row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.row .control-label {
  min-width: 5.5rem;
  font-size: 0.85rem;
}
.row .text-input {
  flex: 1 1 10rem;
}
.btn.small {
  padding: 0.15rem 0.6rem;
}
.hint {
  margin: 0;
  font-size: 0.8rem;
  color: var(--muted);
}
.hint code {
  font-family: var(--font-mono);
}
.table-wrap {
  overflow-x: auto;
}
.tt {
  border-collapse: collapse;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  margin: 0 auto;
}
.tt th,
.tt td {
  padding: 0.22rem 0.6rem;
  text-align: center;
  border-bottom: 1px solid var(--line);
  white-space: nowrap;
}
.tt th {
  font-family: var(--font-ui);
  font-weight: 500;
  vertical-align: bottom;
}
.tt .key {
  display: block;
  font-size: 0.7rem;
  color: var(--muted);
}
.tt .sep {
  border-left: 2px solid var(--line-strong);
}
.tt .concl {
  border-left: 1px dashed var(--line-strong);
}
.tt td.f {
  color: var(--muted);
}
.tt td.t {
  color: var(--ink);
  font-weight: 600;
}
.tt tr.live td {
  background: var(--accent-soft);
}
.tt tr.bad td {
  background: color-mix(in srgb, var(--bad) 18%, transparent);
}
.tt tr.bad td.concl,
.tt tr.bad td:last-child {
  color: var(--bad);
}
.verdict p {
  margin: 0 0 0.45rem;
  font-size: 0.9rem;
}
.good {
  color: var(--good);
}
.bad {
  color: var(--bad);
}
</style>
