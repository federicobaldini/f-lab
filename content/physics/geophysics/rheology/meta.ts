import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Earth Rheology',
  summary: 'Elastic, viscous and plastic behaviour, and Maxwell and Kelvin–Voigt viscoelastic models.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/continuum-mechanics/navier-stokes', 'physics/continuum-mechanics/linear-elasticity'],
  tags: ['rheology', 'viscoelasticity', 'Maxwell model', 'Kelvin-Voigt'],
  outline: [
    'Elastic, Newtonian and non-Newtonian behaviour',
    'Maxwell, Kelvin–Voigt and generalised models',
    'Post-glacial rebound as an application',
  ],
})
