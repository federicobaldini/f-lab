import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gears',
  summary: 'Conjugate profiles, involute spur gears, contact ratio, interference and profile shift, helical, bevel and worm gears.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/mechanisms-and-machines/linkage-kinematics', 'engineering/technical-drawing/geometric-constructions'],
  tags: ['involute gear', 'spur gear', 'contact ratio', 'helical gear', 'interference'],
  outline: [
    'Conjugate action; involute profile; figure: meshing teeth',
    'Contact ratio; interference; profile shift',
    'Helical, bevel, worm gears',
  ],
})
