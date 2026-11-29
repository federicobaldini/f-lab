import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Lorentz Transformation',
  summary: 'Simultaneity, the Lorentz transformation, time dilation, length contraction and velocity addition.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/special-relativity/postulates'],
  tags: ['Lorentz transformation', 'time dilation', 'length contraction', 'simultaneity', 'velocity addition'],
  outline: [
    'Clock synchronisation and relativity of simultaneity',
    'Lorentz transformation; time dilation; length contraction',
    'Velocity addition; c as limit speed; relativistic Doppler',
  ],
})
