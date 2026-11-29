import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Rolling Bearings',
  summary: 'Bearing types, load ratings, life calculation, selection and mounting.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/machine-design/shafts'],
  tags: ['rolling bearing', 'bearing life', 'dynamic load rating', 'L10'],
  outline: [
    'Types and arrangements',
    'Equivalent load; L₁₀ life',
    'Mounting and lubrication',
  ],
})
