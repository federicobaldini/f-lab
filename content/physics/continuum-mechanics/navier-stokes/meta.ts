import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Viscous Fluids and Navier–Stokes',
  summary: 'Newtonian fluids, the Navier–Stokes equation, Poiseuille flow, the Reynolds number and the onset of turbulence.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/continuum-mechanics/ideal-fluids'],
  tags: ['Navier-Stokes', 'viscosity', 'Poiseuille flow', 'Reynolds number', 'turbulence', 'Boussinesq'],
  outline: [
    'Newtonian constitutive law; Navier–Stokes',
    'Poiseuille flow; Boussinesq approximation',
    'Reynolds number and transition to turbulence',
  ],
})
