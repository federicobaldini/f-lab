import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dynamics on a Rotating Earth',
  summary: 'Equations of motion in a rotating frame, scale analysis, geostrophic, gradient and thermal wind, and the Rossby number.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/continuum-mechanics/navier-stokes', 'physics/classical-mechanics/non-inertial-frames'],
  tags: ['geostrophic wind', 'Rossby number', 'thermal wind', 'Coriolis', 'baroclinic'],
  outline: [
    'Equations in a rotating frame; scale analysis',
    'Geostrophic and gradient wind; Rossby number',
    'Thermal wind; barotropic and baroclinic atmospheres; general circulation',
  ],
})
