<script setup lang="ts">
/** Each proof technique as a valid argument, checked by the shared truth-table lab. */
import TruthTableLab from '@/viz/logic/TruthTableLab.vue'
import { labPresets } from '../model'
</script>

<template>
  <TruthTableLab :presets="labPresets" label="Proof techniques as arguments checked by truth tables">
    <template #caption>
      Each preset is the logical form of a proof technique. Shaded rows make every premise true. The argument is
      <strong>valid</strong> when the conclusion is true in all of them, and a marked row is a counterexample. Start
      with contraposition and contradiction, then compare the two invalid forms: deriving a statement r that is not
      known to be false, and proving the converse. You can also edit the formulas.
    </template>
  </TruthTableLab>
</template>
