import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electrochemical Energy Devices',
  summary: 'Fuel cells, electrolysers, batteries and dye-sensitised and photoelectrochemical cells for water splitting.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['chemistry/physical-chemistry/electrode-kinetics', 'physics/energy-physics/solar-energy'],
  tags: ['fuel cell', 'electrolyser', 'water splitting', 'dye-sensitised solar cell', 'battery'],
  outline: [
    'Fuel cells (including microbial)',
    'Electrolysers and photoelectrochemical water splitting',
    'Dye-sensitised solar cells; batteries',
  ],
})
