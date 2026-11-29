import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Ordinary Differential Equations: An Overview',
  summary: 'How laws of change determine motion: what can be solved in closed form, what is guaranteed to exist, and what can be said without solving.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['differential equations', 'ODE', 'Cauchy problem'],
  outline: [
    'Central question: from a law of change to the motion it determines',
    'History: from Newton to Poincaré’s qualitative theory',
    'Map of the subject',
  ],
})
