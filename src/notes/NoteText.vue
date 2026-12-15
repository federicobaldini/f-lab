<script setup lang="ts">
/** What the reader typed, with its formulas. KaTeX is loaded only when there is one. */
import { computed, defineAsyncComponent } from 'vue'
import { splitMath } from './math'

const props = defineProps<{ text: string }>()
/** A formula has been drawn, which may have changed the height. */
const emit = defineEmits<{ drawn: [] }>()

const NoteMath = defineAsyncComponent(() => import('./NoteMath.vue'))
const parts = computed(() => splitMath(props.text))
</script>

<!-- On one line: white space is kept where notes are shown. -->
<template><span><template v-for="(p, i) in parts" :key="i"><NoteMath v-if="'tex' in p" v-bind="p" @drawn="emit('drawn')" /><template v-else>{{ p.text }}</template></template></span></template>
