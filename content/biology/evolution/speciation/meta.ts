import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Species and Speciation',
  summary: 'Species concepts and allopatric, sympatric and chromosomal speciation, polyploidy and hybridisation.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/evolution/evolutionary-thought', 'biology/genetics/population-genetics'],
  tags: ['speciation', 'species concept', 'allopatric speciation', 'polyploidy', 'reproductive isolation'],
  outline: [
    'Species concepts',
    'Allopatric, sympatric, stasipatric models',
    'Polyploidy, hybridisation, parthenogenesis',
  ],
})
