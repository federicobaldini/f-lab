import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Non-Inertial Frames',
  summary: 'Accelerated and rotating frames, centrifugal, Coriolis and Euler forces, and their effects on Earth.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/classical-mechanics/newton-laws'],
  tags: ['non-inertial frame', 'Coriolis force', 'centrifugal force', 'Foucault pendulum'],
  outline: [
    'Transformation of velocity and acceleration between frames',
    'Fictitious forces: drag, centrifugal, Coriolis, Euler',
    'Earth effects: effective gravity, eastward deflection, Foucault pendulum',
  ],
})
