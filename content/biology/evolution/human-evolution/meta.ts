import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Human Evolution and Variation',
  summary: 'The origin and dispersal of Homo sapiens, archaic admixture, and human genetic variation.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/evolution/phylogenetics', 'biology/genetics/population-genetics'],
  tags: ['human evolution', 'Homo sapiens', 'archaic admixture', 'human variation'],
  outline: [
    'Origin of H. sapiens; Palaeolithic migrations',
    'Interaction with archaic humans',
    'Intra- and inter-population variation',
  ],
})
