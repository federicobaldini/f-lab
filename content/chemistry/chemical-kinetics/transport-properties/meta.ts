import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Transport in Gases and Solutions',
  summary: 'Diffusion, viscosity and thermal conduction from kinetic theory, and ionic conductivity and mobility in electrolytes.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/thermodynamics/kinetic-theory'],
  tags: ['diffusion', 'viscosity', 'ionic conductivity', 'ion mobility', 'transport properties'],
  outline: [
    'Transport coefficients of gases',
    'Molar conductivity; Kohlrausch',
    'Ion mobility; Einstein relation',
  ],
})
