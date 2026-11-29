import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dimensional Analysis and Similarity',
  summary: 'The Buckingham Π theorem, dimensionless groups and model testing.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/classical-mechanics/units-and-vectors'],
  tags: ['dimensional analysis', 'Buckingham Pi theorem', 'similarity', 'Reynolds number'],
  outline: [
    'Π theorem',
    'Key groups: Re, Fr, Ma, Eu',
    'Model similarity',
  ],
})
