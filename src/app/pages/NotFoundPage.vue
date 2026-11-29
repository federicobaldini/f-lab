<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found">
    <h1>Not found</h1>
    <p>This page does not exist (yet). <RouterLink to="/">Back to the library</RouterLink>.</p>
  </section>
</template>
