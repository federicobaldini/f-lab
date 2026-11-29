import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Solutions and Colligative Properties',
  summary: 'Phase equilibria and vapour pressure, boiling-point elevation, freezing-point depression and osmotic pressure.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['chemistry/general-chemistry/chemical-equilibrium'],
  tags: ['colligative properties', 'osmotic pressure', 'vapour pressure', 'Raoult law'],
  outline: [
    'PT phase diagrams; vapour pressure; Raoult’s law',
    'Boiling-point elevation and freezing-point depression',
    'Osmotic pressure',
  ],
})
