import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Laurent Series and Isolated Singularities',
  summary:
    'Near an isolated singularity a function has a Laurent expansion. Its principal part classifies the singularity as removable, a pole or essential. Functions meromorphic on the sphere are rational, and near an essential singularity every value is approached (Casorati–Weierstrass) and almost every value attained (Picard).',
  level: 'undergraduate',
  status: 'published',
  order: 7,
  prerequisites: ['math/complex-analysis/cauchy-integral-formula'],
  tags: ['Laurent series', 'annulus', 'principal part', 'isolated singularity', 'removable singularity', 'pole', 'essential singularity', 'meromorphic', 'point at infinity', 'Casorati–Weierstrass', 'Picard theorem', 'Nevanlinna theory'],
  references: [
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. V §1 and Ch. XII', year: 1978 },
  ],
})
