import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fossil Fuels and Thermal Power',
  summary: 'Chemical energy, combustion, steam and gas cycles, and the climate cost.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/energy-physics/energy-scales'],
  tags: ['fossil fuels', 'combustion', 'Rankine cycle', 'combined cycle', 'climate'],
  outline: [
    'Combustion and chemical energy',
    'Steam and gas cycles',
    'Emissions and climate',
  ],
})
