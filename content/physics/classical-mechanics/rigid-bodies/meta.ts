import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Rigid Body Dynamics',
  summary: 'Rotation about a fixed axis, moment of inertia, rolling, the inertia tensor, principal axes and precession of a top.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['physics/classical-mechanics/systems-of-particles', 'math/linear-algebra/spectral-theorem'],
  tags: ['rigid body', 'moment of inertia', 'inertia tensor', 'rolling', 'precession', 'Huygens-Steiner'],
  outline: [
    'Rigid-body kinematics; fixed-axis rotation; Huygens–Steiner',
    'Rolling and rolling friction; physical pendulum',
    'Inertia tensor and principal axes; gyroscope and precession',
  ],
})
