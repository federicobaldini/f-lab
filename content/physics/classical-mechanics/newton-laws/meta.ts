import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Newton’s Laws and Inertial Frames',
  summary: 'Inertia, force and mass, action and reaction, inertial frames and the Galilean transformation.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/classical-mechanics/kinematics'],
  tags: ['Newton laws', 'inertial frame', 'mass', 'Galilean transformation', 'momentum'],
  outline: [
    'First law and inertial frames; Galilean relativity',
    'Second law; momentum and impulse',
    'Third law; contact and constraint forces',
  ],
})
