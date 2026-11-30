import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Elementary Geometry: An Overview',
  summary:
    'Why geometry became the model of deductive reasoning: from measuring fields to Euclid’s axioms, the long story of the parallel postulate, and a map of the modules.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['geometry', 'Euclid', 'axiomatic method'],
  outline: [
    'Central question: how can a few self-evident statements imply that the angles of every triangle sum to two right angles?',
    'History: Egyptian and Babylonian practice, Thales and Pythagoras, Euclid’s Elements, the parallel postulate, Hilbert’s axioms',
    'Main ideas without proofs: congruence, parallels, area, similarity, circles',
    'Map of the subject',
  ],
})
