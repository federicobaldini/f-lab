import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Mechanical Properties and Testing',
  summary: 'Tensile, hardness and impact tests, toughness, fatigue, creep, friction and wear.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/continuum-mechanics/linear-elasticity'],
  tags: ['tensile test', 'hardness', 'toughness', 'fatigue', 'creep'],
  outline: [
    'Tensile curve; yield and ultimate strength',
    'Hardness, impact and toughness',
    'Fatigue, creep, wear',
  ],
})
