import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Systems of Particles and Collisions',
  summary: 'Centre of mass, the cardinal equations, conservation of momentum and angular momentum, collisions and decays.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/classical-mechanics/work-and-energy'],
  tags: ['centre of mass', 'momentum conservation', 'angular momentum', 'collision', 'coefficient of restitution'],
  outline: [
    'Centre of mass and its motion; internal vs external forces',
    'Angular momentum and torque; König’s theorems',
    'Elastic and inelastic collisions; two- and three-body decays',
  ],
})
