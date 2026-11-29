<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { DOMAINS, type DomainId, subjectById } from '@/registry'
import ModuleCard from '../components/ModuleCard.vue'
import NotFoundPage from './NotFoundPage.vue'

const props = defineProps<{ domain: string; subject: string }>()
const entry = computed(() => subjectById.get(`${props.domain}/${props.subject}`))
</script>

<template>
  <NotFoundPage v-if="!entry" />
  <article v-else class="subject-page">
    <nav class="breadcrumbs"><RouterLink to="/">Library</RouterLink> / {{ DOMAINS[entry.domain as DomainId].title }}</nav>
    <h1>{{ entry.title }}</h1>
    <p class="lede">{{ entry.summary }}</p>
    <div class="module-list ordered">
      <ModuleCard v-for="(m, i) in entry.modules" :key="m.id" :module="m" :index="i + 1" />
    </div>
  </article>
</template>
