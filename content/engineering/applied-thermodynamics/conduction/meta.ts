import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Heat Conduction',
  summary: 'Fourier’s law, thermal resistances in plane, cylindrical and spherical walls, fins and transient conduction.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/thermodynamics/heat-transfer', 'math/partial-differential-equations/heat-equation'],
  tags: ['conduction', 'thermal resistance', 'fin', 'Biot number', 'transient conduction'],
  outline: [
    'Thermal resistance networks; critical insulation radius',
    'Fins',
    'Lumped capacity and Biot number; transient solutions',
  ],
})
