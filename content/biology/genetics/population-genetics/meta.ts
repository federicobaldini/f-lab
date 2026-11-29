import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Population Genetics',
  summary: 'Allele frequencies, the Hardy–Weinberg equilibrium and the forces that change it: selection, drift, mutation and migration.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['biology/genetics/mendelian-inheritance', 'math/probability/stochastic-processes'],
  tags: ['Hardy-Weinberg', 'allele frequency', 'genetic drift', 'natural selection', 'Wright-Fisher'],
  outline: [
    'Hardy–Weinberg equilibrium',
    'Selection and its dynamics',
    'Drift (Wright–Fisher); figure: allele frequencies in finite populations',
  ],
})
