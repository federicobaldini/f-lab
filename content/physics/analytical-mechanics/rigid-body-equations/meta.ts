import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Euler’s Equations for the Rigid Body',
  summary: 'Rotating frames, Euler’s equations, the free top and the stability of rotation about principal axes.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/analytical-mechanics/lagrangian-mechanics', 'physics/classical-mechanics/rigid-bodies'],
  tags: ['Euler equations', 'Euler angles', 'free rigid body', 'tennis racket theorem'],
  outline: [
    'Composition of motions; angular velocity',
    'Euler’s equations; Poinsot description',
    'Stability of rotation about principal axes; Euler angles and the heavy top',
  ],
})
