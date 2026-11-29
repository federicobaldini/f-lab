<script setup lang="ts">
/** The colour key: the phase portrait of f(z) = z itself, rendered by the same engine. */
import DomainColoring from '@/viz/complex/DomainColoring.vue'
</script>

<template>
  <figure class="figure wheel-figure">
    <div class="wheel">
      <DomainColoring expr="z" :view="{ cx: 0, cy: 0, span: 2.2 }" :aspect="1" :interactive="false" :options="{ modulus: false }" label="Colour wheel" />
    </div>
    <figcaption>
      The phase portrait of <i>f</i>(<i>z</i>) = <i>z</i> is the colour key. A point coloured like the direction θ on this
      wheel has arg f = θ.
    </figcaption>
  </figure>
</template>

<style scoped>
.wheel-figure {
  display: flex;
  gap: 1.2rem;
  align-items: center;
}
.wheel {
  width: 7.5rem;
  flex: none;
  border-radius: 50%;
  overflow: hidden;
}
.wheel-figure figcaption {
  margin: 0;
}
</style>
