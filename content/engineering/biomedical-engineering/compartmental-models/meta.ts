import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Compartmental Models and Identification',
  summary: 'Compartments and exchange kinetics, input–output experiments, parameter estimation and a priori identifiability.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/differential-equations/linear-systems', 'math/statistics/maximum-likelihood'],
  tags: ['compartmental model', 'identifiability', 'parameter estimation', 'tracer kinetics'],
  outline: [
    'Compartments and linear kinetics',
    'Experiment design; parameter estimation',
    'A priori identifiability',
  ],
})
