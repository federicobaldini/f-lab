import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Species Interactions',
  summary: 'Competition, predation and mutualism; Lotka–Volterra models and the competitive exclusion principle.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/ecology/population-growth', 'math/differential-equations/linear-systems'],
  tags: ['Lotka-Volterra', 'predation', 'competition', 'mutualism', 'competitive exclusion'],
  outline: [
    'Lotka–Volterra predator–prey; figure: phase-plane cycles',
    'Competition and exclusion',
    'Mutualism and parasitism',
  ],
})
