import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Melt Rheology and Processing',
  summary: 'Viscoelasticity of melts, additives and degradation, and extrusion, injection moulding and film blowing.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['chemistry/polymers/polymer-solid-state', 'physics/continuum-mechanics/navier-stokes'],
  tags: ['polymer rheology', 'viscoelasticity', 'extrusion', 'injection moulding', 'additives'],
  outline: [
    'Shear thinning and viscoelasticity',
    'Additives; thermal and oxidative degradation',
    'Extrusion, moulding, blown film',
  ],
})
