import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Statics of Beams and Structures',
  summary: 'Supports and constraints, isostatic and hyperstatic structures, reactions, and graphical statics.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/classical-mechanics/statics'],
  tags: ['beam', 'support reaction', 'statically determinate', 'graphical statics'],
  outline: [
    'Constraints and their reactions',
    'Kinematic and static determinacy',
    'Force polygon and funicular polygon',
  ],
})
