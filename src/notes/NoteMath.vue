<script setup lang="ts">
/** A formula typed by the reader. One that KaTeX cannot read is shown as it was typed. */
import katex from 'katex'
import { computed, onMounted } from 'vue'
import { texMacros } from '@/viz/tex-macros'

const props = defineProps<{ tex: string; display: boolean; source: string }>()
const emit = defineEmits<{ drawn: [] }>()

const html = computed(() => {
  try {
    return katex.renderToString(props.tex, { displayMode: props.display, throwOnError: true, strict: 'ignore', trust: false, maxSize: 20, macros: { ...texMacros } })
  } catch {
    return null
  }
})
onMounted(() => emit('drawn'))
</script>

<template><span v-if="html" class="note-math" v-html="html" /><span v-else>{{ source }}</span></template>
