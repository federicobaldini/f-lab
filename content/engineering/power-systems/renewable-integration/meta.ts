import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Renewable Generation and Smart Grids',
  summary: 'Wind and PV control (MPPT), grid-connection rules, energy communities and smart grids.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['engineering/power-systems/frequency-and-voltage-control', 'physics/energy-physics/solar-energy', 'engineering/power-electronics/inverters'],
  tags: ['MPPT', 'grid connection', 'smart grid', 'energy community', 'wind turbine control'],
  outline: [
    'Wind turbine operating regions; variable speed',
    'PV characteristics; MPPT; figure: P–V curve and its maximum',
    'Grid codes; energy communities; smart grids',
  ],
})
