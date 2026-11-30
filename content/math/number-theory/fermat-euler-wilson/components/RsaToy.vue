<script setup lang="ts">
/**
 * Toy RSA with small primes. The key (n, e) is public, d = e⁻¹ mod φ(n) is private. Encryption m ↦ mᵉ mod n and
 * decryption c ↦ cᵈ mod n, computed by square-and-multiply; the readout checks cᵈ ≡ m.
 */
import { computed, ref, watch } from 'vue'
import { gcd } from '@/numerics/integers'
import { Figure, Readout, Slider } from '@/viz'
import { powModSteps, rsaKey } from '../model'

const primes = [11, 13, 17, 23, 31, 53, 61, 101, 211, 467, 503]
const p = ref(61)
const q = ref(53)
const ph = computed(() => (p.value - 1) * (q.value - 1))
const exponents = computed(() => [3, 5, 7, 11, 13, 17, 257, 65537].filter((e) => e < ph.value && gcd(e, ph.value) === 1))
const e = ref(17)
watch(exponents, (list) => {
  if (!list.includes(e.value)) e.value = list[0] ?? 3
})
const key = computed(() => rsaKey(p.value, q.value, e.value))
const m = ref(65)
watch(key, (k) => {
  if (k && m.value >= k.n) m.value = k.n - 1
})
const enc = computed(() => (key.value ? powModSteps(m.value, key.value.e, key.value.n) : null))
const dec = computed(() => (key.value && enc.value ? powModSteps(enc.value.value, key.value.d, key.value.n) : null))
const ok = computed(() => dec.value?.value === m.value)
const rows = computed(() => {
  const k = key.value
  if (!k || !enc.value || !dec.value) return [{ tex: '\\text{key}', value: 'choose two different primes', emphasis: 'bad' as const }]
  return [
    { tex: 'n = pq', value: `${k.n} (public)` },
    { tex: '\\varphi(n) = (p-1)(q-1)', value: `${k.phi} (secret)` },
    { tex: 'e', value: `${k.e} (public)` },
    { tex: 'd = e^{-1} \\bmod \\varphi(n)', value: `${k.d} (secret)` },
    { tex: 'c = m^e \\bmod n', value: `${enc.value.value}  (${enc.value.multiplications} multiplications)` },
    { tex: 'c^d \\bmod n', value: `${dec.value.value}  (${dec.value.multiplications} multiplications)`, emphasis: ok.value ? ('good' as const) : ('bad' as const) },
    { tex: '\\gcd(m, n)', value: String(gcd(m.value, k.n)) },
  ]
})
const trace = computed(() => (dec.value ? dec.value.steps.map((s) => `${s.bit}:${s.value}`).join('  ') : ''))
</script>

<template>
  <Figure>
    <div class="rsa-pick">
      <span class="muted">p</span>
      <div class="chips">
        <button v-for="x in primes" :key="'p' + x" class="chip" :class="{ active: p === x }" type="button" @click="p = x">{{ x }}</button>
      </div>
      <span class="muted">q</span>
      <div class="chips">
        <button v-for="x in primes" :key="'q' + x" class="chip" :class="{ active: q === x }" type="button" @click="q = x">{{ x }}</button>
      </div>
      <span class="muted">e</span>
      <div class="chips">
        <button v-for="x in exponents" :key="'e' + x" class="chip" :class="{ active: e === x }" type="button" @click="e = x">{{ x }}</button>
      </div>
    </div>
    <Readout :rows="rows" style="margin-top: 0.8rem" />
    <p v-if="dec" class="trace">
      <span class="muted">decryption, bit by bit of d = {{ key?.d.toString(2) }}₂ (bit : accumulator):</span><br />{{ trace }}
    </p>
    <template #controls>
      <Slider v-if="key" v-model="m" label="message m" :min="0" :max="key.n - 1" />
    </template>
    <template #caption>
      Pick two primes and an exponent e coprime to φ(n); the chips offer only valid e. The message m is any residue modulo n.
      Decryption returns m every time, including for m divisible by p or q (try m = p): the proof uses the Chinese remainder
      theorem, not only Euler's theorem. The trace shows square-and-multiply: about log₂ d squarings, plus one
      multiplication per binary digit 1.
    </template>
  </Figure>
</template>

<style scoped>
.rsa-pick {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.4rem 0.8rem;
  align-items: center;
}
.trace {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  overflow-wrap: anywhere;
  margin: 0.6rem 0 0;
}
</style>
