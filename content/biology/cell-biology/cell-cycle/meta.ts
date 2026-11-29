import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Cell Cycle, Mitosis and Meiosis',
  summary: 'Phases of the cycle, cyclins and CDKs, checkpoints, mitosis, meiosis and gametogenesis.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/cell-biology/nucleus', 'biology/cell-biology/cytoskeleton'],
  tags: ['cell cycle', 'mitosis', 'meiosis', 'cyclin', 'checkpoint'],
  outline: [
    'Phases; cyclins, CDKs, checkpoints',
    'Mitosis and the spindle',
    'Meiosis; gametogenesis and fertilisation',
  ],
})
