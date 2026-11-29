<script setup lang="ts">
/** Runtime KaTeX for dynamic labels inside interactive figures. Prose math is rendered at build time. */
import katex from 'katex'
import { computed } from 'vue'
import { texMacros } from './tex-macros'

const props = withDefaults(defineProps<{ tex: string; display?: boolean }>(), { display: false })
const html = computed(() =>
  katex.renderToString(props.tex, { displayMode: props.display, throwOnError: false, macros: { ...texMacros } }),
)
</script>

<template>
  <span class="tex" :class="{ display }" v-html="html" />
</template>
