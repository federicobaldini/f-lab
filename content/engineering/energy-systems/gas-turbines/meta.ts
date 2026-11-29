import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gas Turbines',
  summary: 'The Brayton cycle, optimal pressure ratio, component efficiencies and combustors.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/energy-systems/combustion', 'engineering/energy-systems/turbomachinery-principles'],
  tags: ['gas turbine', 'Brayton cycle', 'pressure ratio', 'polytropic efficiency'],
  outline: [
    'Ideal and real Brayton cycle',
    'Optimal pressure ratio; figure: efficiency and work vs β',
    'Polytropic efficiency; combustor',
  ],
})
