import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Conductors and Capacitance',
  summary: 'Conductors in equilibrium, uniqueness, capacitors, shielding and the method of images.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/electromagnetism/electric-potential'],
  tags: ['conductor', 'capacitance', 'capacitor', 'method of images', 'uniqueness theorem'],
  outline: [
    'Field inside conductors; induction; hollow conductors and shielding',
    'Uniqueness for the Laplace equation; method of images',
    'Capacitance; capacitors in series and parallel; force between plates',
  ],
})
