import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Convection',
  summary: 'Boundary layers, dimensionless numbers and correlations for forced and natural convection.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/applied-thermodynamics/conduction', 'engineering/fluid-mechanics/dimensional-analysis'],
  tags: ['convection', 'boundary layer', 'Nusselt number', 'natural convection'],
  outline: [
    'Boundary layers',
    'Nusselt, Reynolds, Prandtl, Grashof numbers',
    'Forced and natural convection correlations',
  ],
})
