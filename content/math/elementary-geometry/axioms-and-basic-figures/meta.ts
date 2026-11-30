import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Axioms and Basic Figures',
  summary:
    'Points, lines and planes, Euclid’s postulates and common notions, and the first figures: segments, rays, angles and their measure, and the gaps that Hilbert’s axioms fill.',
  level: 'introductory',
  status: 'planned',
  order: 1,
  prerequisites: [],
  tags: ['axiom', 'postulate', 'point', 'line', 'segment', 'angle'],
  outline: [
    'Undefined terms and axioms; why a geometry needs them',
    'Euclid’s five postulates and common notions',
    'Segments, rays, half-planes, angles; comparing and adding them',
    'Right, acute, obtuse angles; vertical angles are equal',
    'What Euclid tacitly assumed (betweenness, continuity) and Hilbert’s repair',
  ],
})
