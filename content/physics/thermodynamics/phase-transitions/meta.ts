import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Phase Transitions',
  summary: 'Phase diagrams, the Clausius–Clapeyron equation, Gibbs’ phase rule and the critical point.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/thermodynamics/thermodynamic-potentials'],
  tags: ['phase transition', 'Clausius-Clapeyron', 'phase rule', 'critical point', 'latent heat'],
  outline: [
    'Phase diagrams of pure substances',
    'Clausius–Clapeyron equation',
    'Gibbs phase rule; critical point; first- and second-order transitions',
  ],
})
