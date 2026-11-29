import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Kinematics',
  summary: 'Position, velocity and acceleration in Cartesian, polar and intrinsic coordinates; curvature of a trajectory.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/classical-mechanics/units-and-vectors', 'math/real-analysis/differentiation'],
  tags: ['kinematics', 'velocity', 'acceleration', 'polar coordinates', 'radius of curvature'],
  outline: [
    '1D and 3D motion; projectile motion',
    'Tangential and normal acceleration; osculating circle',
    'Circular motion in polar coordinates; Poisson formulas',
  ],
})
