import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Kinematics of Linkages',
  summary: 'Position, velocity and acceleration analysis, instant centres and Aronhold–Kennedy, the four-bar and slider-crank, Grashof’s rule and singularities.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/mechanisms-and-machines/kinematic-pairs-and-mobility', 'physics/classical-mechanics/kinematics'],
  tags: ['four-bar linkage', 'instant centre', 'Grashof criterion', 'slider-crank'],
  outline: [
    'Position analysis; figure: four-bar with coupler curve',
    'Instant centres; Aronhold–Kennedy; velocity and acceleration',
    'Grashof rule; dead points; quick-return and straight-line mechanisms',
  ],
})
