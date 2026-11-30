<script setup lang="ts">
/**
 * Quantifier order on a 5 × 5 relation. Each cell (x, y) is a toggle for R(x, y). The four statements
 * ∀x∃y, ∃y∀x, ∃x∀y, ∀y∃x are evaluated live; the selected one highlights its witnesses (green) or,
 * when it fails, the witnesses of its negation (red).
 */
import { computed, ref, watch } from 'vue'
import { Figure, Readout, Tex } from '@/viz'
import { explain, type Pattern, patterns, type Relation, relationPresets } from '../model'

const selectedPreset = ref('equal')
const R = ref<Relation>([])
watch(
  selectedPreset,
  (id) => {
    const p = relationPresets.find((q) => q.id === id)
    if (p) R.value = p.R.map((row) => [...row])
  },
  { immediate: true },
)
const preset = computed(() => relationPresets.find((q) => q.id === selectedPreset.value))
const edited = computed(() => !preset.value || JSON.stringify(preset.value.R) !== JSON.stringify(R.value))

const pattern = ref<Pattern>('AxEy')
const info = computed(() => patterns.find((p) => p.id === pattern.value)!)
const ex = computed(() => explain(pattern.value, R.value))
const key = (x: number, y: number) => `${x},${y}`
const goodSet = computed(() => new Set(ex.value.good.map(([x, y]) => key(x, y))))
const badSet = computed(() => new Set(ex.value.bad.map(([x, y]) => key(x, y))))

const results = computed(() => patterns.map((p) => ({ ...p, holds: explain(p.id, R.value).holds })))
const rows = computed(() => [
  ...results.value.map((r) => ({ tex: r.tex, value: r.holds ? 'true' : 'false', emphasis: r.holds ? ('good' as const) : ('bad' as const) })),
  {
    tex: '\\exists y\\,\\forall x \\Rightarrow \\forall x\\,\\exists y',
    value: !results.value[1]!.holds || results.value[0]!.holds ? 'holds' : 'violated',
    emphasis: 'good' as const,
  },
])

function toggle(x: number, y: number) {
  const row = R.value[x]
  if (row) row[y] = !row[y]
}
const size = 5
const idx = Array.from({ length: size }, (_, i) => i)
</script>

<template>
  <Figure>
    <div class="chips">
      <span class="muted chip-label">R(x, y):</span>
      <button v-for="p in relationPresets" :key="p.id" class="chip" :class="{ active: selectedPreset === p.id && !edited }" type="button" @click="selectedPreset = p.id; R = p.R.map((r) => [...r])">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <div class="chips">
      <span class="muted chip-label">show:</span>
      <button v-for="p in patterns" :key="p.id" class="chip" :class="{ active: pattern === p.id }" type="button" @click="pattern = p.id">
        <Tex :tex="p.tex" />
      </button>
    </div>
    <div class="two">
      <div class="grid-wrap">
        <table class="grid" aria-label="Relation R on {1,…,5} × {1,…,5}; press a cell to toggle it">
          <thead>
            <tr>
              <th scope="col"><span class="corner">x \ y</span></th>
              <th v-for="y in idx" :key="y" scope="col">{{ y + 1 }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="x in idx" :key="x">
              <th scope="row">{{ x + 1 }}</th>
              <td v-for="y in idx" :key="y">
                <button
                  type="button"
                  class="cell"
                  :class="{ on: R[x]?.[y], good: goodSet.has(key(x, y)), bad: badSet.has(key(x, y)) }"
                  :aria-pressed="R[x]?.[y] ? 'true' : 'false'"
                  :aria-label="`R(${x + 1}, ${y + 1}) is ${R[x]?.[y] ? 'true' : 'false'}`"
                  @click="toggle(x, y)"
                >
                  {{ R[x]?.[y] ? '●' : '' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div>
        <Readout :rows="rows" />
        <p class="verdict">
          <Tex :tex="info.tex" /> means “{{ info.words }}”.
          <template v-if="ex.holds"><strong class="good">True:</strong> the green cells are witnesses.</template>
          <template v-else>
            <strong class="bad">False.</strong> Its negation <Tex :tex="info.negTex" /> holds; the red cells witness it.
          </template>
        </p>
        <p v-if="preset && !edited" class="muted note">{{ preset.note }}</p>
        <p v-else class="muted note">Edited relation. Pick a preset to restore one.</p>
      </div>
    </div>
    <template #caption>
      Rows are x, columns are y, and a dot means R(x, y) is true; press a cell to toggle it. With
      <Tex tex="y = x" /> every row has a dot, so <Tex tex="\forall x\,\exists y" /> holds, but no column is full, so
      <Tex tex="\exists y\,\forall x" /> fails. Try to make <Tex tex="\exists y\,\forall x" /> true while
      <Tex tex="\forall x\,\exists y" /> is false: the last line of the readout says it cannot be done.
    </template>
  </Figure>
</template>

<style scoped>
.chip-label {
  font-size: 0.8rem;
  align-self: center;
}
.grid-wrap {
  display: flex;
  justify-content: center;
  overflow-x: auto;
}
.grid {
  border-collapse: separate;
  border-spacing: 3px;
  font-family: var(--font-ui);
  font-size: 0.8rem;
}
.grid th,
.grid td {
  padding: 0;
  border: none;
  text-align: center;
}
.grid th {
  color: var(--muted);
  font-weight: 500;
  padding: 0 0.2rem;
}
.corner {
  font-size: 0.7rem;
  white-space: nowrap;
}
.cell {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 6px;
  border: 1px solid var(--line-strong);
  background: var(--bg);
  color: var(--ink);
  font-size: 1rem;
  cursor: pointer;
  padding: 0;
}
.cell.on {
  background: var(--accent-soft);
}
.cell:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.cell.good {
  border: 2px solid var(--good);
  background: color-mix(in srgb, var(--good) 22%, transparent);
}
.cell.bad {
  border: 2px solid var(--bad);
  background: color-mix(in srgb, var(--bad) 18%, transparent);
}
.verdict {
  margin: 0.8rem 0 0.4rem;
  font-size: 0.9rem;
}
.note {
  margin: 0;
  font-size: 0.85rem;
}
.good {
  color: var(--good);
}
.bad {
  color: var(--bad);
}
</style>
