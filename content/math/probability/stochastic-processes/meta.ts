import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Introduction to Stochastic Processes',
  summary: 'Random walks, Markov chains, the Poisson process, stationarity and autocorrelation.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['math/probability/limit-theorems'],
  tags: ['stochastic process', 'Markov chain', 'Poisson process', 'random walk', 'stationarity'],
  outline: [
    'Random walk; Markov chains and stationary distributions',
    'Poisson process',
    'Stationary and weakly stationary processes; autocorrelation',
  ],
})
