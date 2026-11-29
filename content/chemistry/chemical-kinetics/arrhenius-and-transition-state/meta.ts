import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Temperature Dependence and Transition-State Theory',
  summary: 'The Arrhenius equation, collision theory and transition-state theory from partition functions.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/chemical-kinetics/reaction-mechanisms-kinetics', 'physics/statistical-mechanics/canonical-ensemble'],
  tags: ['Arrhenius equation', 'activation energy', 'collision theory', 'transition-state theory', 'Eyring equation'],
  outline: [
    'Arrhenius plots',
    'Collision theory',
    'Transition-state theory; Eyring equation; equilibrium constants from partition functions',
  ],
})
