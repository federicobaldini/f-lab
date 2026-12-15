<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { cycleTheme, theme } from './theme'
</script>

<template>
  <header class="site-header">
    <RouterLink to="/" class="brand" aria-label="f-lab home"><span class="brand-mark">f</span>-lab</RouterLink>
    <nav>
      <RouterLink to="/">Library</RouterLink>
      <RouterLink to="/graph"><span class="wide-only">Knowledge graph</span><span class="narrow-only">Graph</span></RouterLink>
      <RouterLink to="/index">Index</RouterLink>
      <RouterLink to="/notes">Notes</RouterLink>
      <RouterLink to="/book">Book</RouterLink>
      <button class="theme-toggle" type="button" :title="`Theme: ${theme}`" @click="cycleTheme">
        {{ theme === 'dark' ? '☾' : theme === 'light' ? '☀' : '◐' }}
      </button>
    </nav>
  </header>
  <main class="site-main">
    <RouterView />
  </main>
</template>
