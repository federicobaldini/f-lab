import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Respiratory Mechanics and Ventilation',
  summary: 'Resistance–compliance models of the lungs and mechanical ventilation.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/physiology/respiratory-system', 'engineering/circuit-theory/transients'],
  tags: ['respiratory mechanics', 'lung compliance', 'mechanical ventilation'],
  outline: [
    'RC models of the respiratory system',
    'Mechanical ventilators',
  ],
})
