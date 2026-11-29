import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Muscle Physiology',
  summary: 'Excitation–contraction coupling, the force–length and force–velocity relations, and smooth and cardiac muscle.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/physiology/synaptic-transmission', 'biology/histology-and-anatomy/muscle-tissue'],
  tags: ['muscle contraction', 'excitation-contraction coupling', 'force-velocity', 'cross-bridge'],
  outline: [
    'Excitation–contraction coupling',
    'Cross-bridge cycle; force–length and force–velocity',
    'Smooth and cardiac muscle',
  ],
})
