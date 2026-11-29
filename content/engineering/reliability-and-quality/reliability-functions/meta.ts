import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Reliability Functions and Failure Rates',
  summary: 'Reliability and hazard functions, the bathtub curve, MTTF, and the exponential and Weibull models.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/probability/standard-distributions'],
  tags: ['reliability function', 'hazard rate', 'MTTF', 'Weibull distribution', 'bathtub curve'],
  outline: [
    'Reliability, unreliability, hazard rate',
    'Bathtub curve; MTTF',
    'Exponential and Weibull models; degradation',
  ],
})
