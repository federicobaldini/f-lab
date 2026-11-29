<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { DOMAINS, type DomainId, modules, subjects } from '@/registry'
import ModuleCard from '../components/ModuleCard.vue'

const query = ref('')
const normalise = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
const results = computed(() => {
  const q = normalise(query.value.trim())
  if (!q) return []
  const terms = q.split(/\s+/)
  return modules.filter((m) => {
    const hay = normalise([m.title, m.summary, m.id, ...m.tags].join(' '))
    return terms.every((t) => hay.includes(t))
  })
})

const domains = computed(() =>
  (Object.keys(DOMAINS) as DomainId[]).map((id) => ({
    id,
    title: DOMAINS[id].title,
    subjects: subjects.filter((s) => s.domain === id),
  })),
)
const counts = (mods: typeof modules) => {
  const ready = mods.filter((m) => m.status !== 'planned').length
  return `${ready} module${ready === 1 ? '' : 's'}${mods.length > ready ? ` · ${mods.length - ready} planned` : ''}`
}
</script>

<template>
  <section class="hero">
    <h1>Understand it by seeing it, then prove it.</h1>
    <p>
      Rigorous explanations of mathematics, physics, chemistry, biology and engineering. Each one is built around
      interactive figures and ordered by its prerequisites.
    </p>
    <input v-model="query" class="search" type="search" placeholder="Search modules, e.g. “residue”, “conformal”…" aria-label="Search modules" />
  </section>

  <section v-if="query.trim()" class="results">
    <p v-if="results.length === 0" class="muted">No module matches “{{ query }}”.</p>
    <div class="module-list">
      <ModuleCard v-for="m in results" :key="m.id" :module="m" />
    </div>
  </section>

  <template v-else>
    <section v-for="d in domains" :key="d.id" class="domain">
      <h2>{{ d.title }}</h2>
      <div v-if="d.subjects.length" class="subject-grid">
        <RouterLink v-for="s in d.subjects" :key="s.id" :to="`/${s.id}`" class="subject-card">
          <span class="subject-title">{{ s.title }}</span>
          <span class="subject-summary">{{ s.summary }}</span>
          <span class="subject-count">{{ counts(s.modules) }}</span>
        </RouterLink>
      </div>
      <p v-else class="muted empty">Nothing here yet.</p>
    </section>
  </template>
</template>
