import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Kinetostatic Analysis',
  summary: 'Forces in mechanisms by systematic, graphical and energy methods.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/mechanisms-and-machines/linkage-kinematics', 'engineering/mechanisms-and-machines/friction-and-efficiency'],
  tags: ['kinetostatics', 'virtual work', 'force analysis'],
  outline: [
    'Systematic and graphical methods',
    'Energy (virtual work) method',
  ],
})
