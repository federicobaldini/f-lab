import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Myoglobin, Haemoglobin and Allostery',
  summary: 'Oxygen binding curves, cooperativity, the Hill equation and sickle-cell haemoglobin.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/biochemistry/amino-acids-and-proteins'],
  tags: ['haemoglobin', 'myoglobin', 'allostery', 'cooperativity', 'Hill equation'],
  outline: [
    'Binding curves; figure: hyperbolic vs sigmoid saturation',
    'Cooperativity and allosteric models',
    'Sickle-cell haemoglobin',
  ],
})
