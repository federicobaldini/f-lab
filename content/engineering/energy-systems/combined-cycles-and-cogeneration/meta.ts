import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Combined Cycles and Cogeneration',
  summary: 'Heat-recovery steam generators, combined-cycle plants and combined heat and power.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/energy-systems/gas-turbines', 'engineering/energy-systems/steam-plants'],
  tags: ['combined cycle', 'HRSG', 'cogeneration', 'CHP'],
  outline: [
    'HRSG: single and dual pressure; pinch',
    'Supplementary firing',
    'Cogeneration design and indices',
  ],
})
