<script setup lang="ts">
/**
 * A finite relation R ⊆ X × Y as a table of toggle buttons: rows are x, columns are y, and a dot means R(x, y).
 * Pressing a cell emits `toggle(x, y)` (0-based); the caller owns the relation. Cells can be marked as witnesses
 * (`mark` → green or red border) and marked cells can be tinted (`tint` → a CSS colour, e.g. a class colour).
 */
import { computed } from 'vue'
import { colCount, related, type Relation, rowCount } from '@/numerics/relation'

const props = withDefaults(
  defineProps<{
    relation: Relation
    /** Accessible name of the table. */
    label: string
    rowLabels?: readonly string[]
    colLabels?: readonly string[]
    /** Text in the top-left header cell. */
    corner?: string
    mark?: (x: number, y: number) => 'good' | 'bad' | undefined
    tint?: (x: number, y: number) => string | undefined
  }>(),
  { corner: 'x \\ y', mark: () => undefined, tint: () => undefined },
)
const emit = defineEmits<{ toggle: [x: number, y: number] }>()

const rows = computed(() => Array.from({ length: rowCount(props.relation) }, (_, i) => i))
const cols = computed(() => Array.from({ length: colCount(props.relation) }, (_, j) => j))
const rowName = (x: number) => props.rowLabels?.[x] ?? String(x + 1)
const colName = (y: number) => props.colLabels?.[y] ?? String(y + 1)
function style(x: number, y: number) {
  const c = related(props.relation, x, y) ? props.tint(x, y) : undefined
  return c ? { background: `color-mix(in srgb, ${c} 30%, transparent)` } : undefined
}
</script>

<template>
  <div class="grid-wrap">
    <table class="grid" :aria-label="label">
      <thead>
        <tr>
          <th scope="col"><span class="corner">{{ corner }}</span></th>
          <th v-for="y in cols" :key="y" scope="col">{{ colName(y) }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="x in rows" :key="x">
          <th scope="row">{{ rowName(x) }}</th>
          <td v-for="y in cols" :key="y">
            <button
              type="button"
              class="cell"
              :class="[{ on: related(relation, x, y) }, mark(x, y)]"
              :style="style(x, y)"
              :aria-pressed="related(relation, x, y) ? 'true' : 'false'"
              :aria-label="`R(${rowName(x)}, ${colName(y)}) is ${related(relation, x, y) ? 'true' : 'false'}`"
              @click="emit('toggle', x, y)"
            >
              {{ related(relation, x, y) ? '●' : '' }}
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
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
</style>
