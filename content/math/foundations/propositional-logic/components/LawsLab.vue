<script setup lang="ts">
/** The module's truth-table figure: the shared lab with laws of equivalence and two arguments. */
import TruthTableLab from '@/viz/logic/TruthTableLab.vue'
import { labPresets } from '../model'
</script>

<template>
  <TruthTableLab :presets="labPresets" label="Truth tables of two formulas">
    <template #caption>
      Two formulas are <strong>equivalent</strong> when their columns agree in every row. Rows where they differ are
      marked. Start with the contrapositive (same column) and the converse (different column), then type your own
      formulas. The last two presets test arguments instead: shaded rows make every premise true, and a marked row is a
      counterexample. Below the verdict, the lab negates A and pushes ¬ inward to a negation normal form.
    </template>
  </TruthTableLab>
</template>
