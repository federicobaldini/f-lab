import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Laurent Series and Isolated Singularities",
  summary:
    "Near an isolated singularity a function has a Laurent expansion. Its principal part classifies the singularity as removable, a pole, or essential.",
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['math/complex-analysis/cauchy-integral-formula'],
  tags: ['complex analysis'],
  outline: [
    "Laurent expansion on annuli, with existence and uniqueness proofs",
    "Riemann’s removable singularity theorem",
    "Poles and orders; meromorphic functions; behaviour at ∞",
    "Casorati–Weierstrass theorem; statement of the big Picard theorem",
    "Visual: phase portraits of the three types and their Laurent coefficients",
  ],
})
