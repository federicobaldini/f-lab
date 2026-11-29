import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Maximum Modulus and the Schwarz Lemma",
  summary:
    "A holomorphic function has no interior maximum of its modulus. The Schwarz lemma and the automorphisms of the disc follow.",
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['math/complex-analysis/cauchy-integral-formula'],
  tags: ['complex analysis'],
  outline: [
    "Maximum modulus principle (three proofs)",
    "Schwarz lemma and Schwarz–Pick; the hyperbolic metric on 𝔻",
    "Aut(𝔻) and Aut(ℂ)",
    "Phragmén–Lindelöf and Hadamard three-lines theorems",
    "Visual: |f| as a surface with no interior peaks; disc automorphisms acting on the hyperbolic plane",
  ],
})
