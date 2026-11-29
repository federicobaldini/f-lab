import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Friction, Wear and Efficiency',
  summary: 'Coulomb and rolling friction, Hertz contact, wear, and the efficiency of machines in series and parallel; self-locking.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/mechanisms-and-machines/kinematic-pairs-and-mobility', 'physics/classical-mechanics/forces-and-friction'],
  tags: ['efficiency', 'Coulomb friction', 'rolling friction', 'self-locking', 'Hertz contact'],
  outline: [
    'Friction in pairs: friction circle, inclined plane, screw',
    'Efficiency; series and parallel machines; reverse motion',
    'Bearings, brakes, wheels; wear',
  ],
})
