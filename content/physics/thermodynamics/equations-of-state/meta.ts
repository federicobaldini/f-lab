import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Equations of State',
  summary: 'Ideal and van der Waals gases, PVT surfaces, thermal expansion and compressibility, and other systems (wires, surfaces, paramagnets).',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/thermodynamics/temperature'],
  tags: ['equation of state', 'ideal gas', 'van der Waals', 'compressibility', 'phase diagram'],
  outline: [
    'Ideal gas; van der Waals and real gases',
    'Expansion coefficient and compressibility',
    'Other systems: stretched wire, surface film, paramagnet',
  ],
})
