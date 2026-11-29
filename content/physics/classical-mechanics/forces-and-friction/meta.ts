import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Forces, Friction and Drag',
  summary: 'Springs, static and kinetic friction, viscous and quadratic drag, terminal velocity and the Reynolds number.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/classical-mechanics/newton-laws', 'math/differential-equations/first-order-equations'],
  tags: ['friction', 'drag', 'terminal velocity', 'Hooke law', 'Stokes law'],
  outline: [
    'Hooke’s law; static and dynamic friction',
    'Linear (Stokes) and quadratic drag; terminal velocity',
    'Reynolds number and the drag regimes',
  ],
})
