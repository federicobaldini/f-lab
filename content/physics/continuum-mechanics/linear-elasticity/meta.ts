import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Elasticity',
  summary: 'Hooke’s law for isotropic solids, the Lamé parameters, Young’s modulus and Poisson ratio, and lithostatic stress.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/continuum-mechanics/stress'],
  tags: ['elasticity', 'Lamé parameters', 'Young modulus', 'Poisson ratio', 'bulk modulus'],
  outline: [
    'Constitutive relations; isotropy',
    'Lamé, bulk, shear, Young and Poisson moduli and their limits',
    'Crustal stress; tectonic regimes; friction on faults',
  ],
})
