<script setup lang="ts">
/** The overview's figure: the shared truth-table lab with arguments that differ only in form. */
import TruthTableLab from '@/viz/logic/TruthTableLab.vue'
import { argumentPresets } from '../model'
</script>

<template>
  <TruthTableLab :presets="argumentPresets" label="Truth table of an argument">
    <template #caption>
      An argument is <strong>valid</strong> when no row of the truth table makes every premise true and the conclusion
      false. Shaded rows are those where all premises hold; a row marked in red is a counterexample. Compare
      <em>modus ponens</em> with <em>affirming the consequent</em>: the premises look alike, but only the first is valid.
      Edit the formulas to test your own arguments.
    </template>
  </TruthTableLab>
</template>
