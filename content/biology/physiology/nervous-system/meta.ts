import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sensory, Motor and Central Systems',
  summary: 'Sensory transduction, motor control and the organisation of the central nervous system.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/physiology/synaptic-transmission'],
  tags: ['sensory system', 'motor system', 'central nervous system', 'reflex'],
  outline: [
    'Sensory receptors and coding',
    'Motor units, reflexes, motor control',
    'CNS organisation',
  ],
})
