import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Standard Model at a Glance',
  summary: 'Leptons, quarks and gauge bosons, the four interactions and their strengths, and the parameters of the Standard Model.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/special-relativity/relativistic-dynamics', 'physics/quantum-mechanics/spin'],
  tags: ['Standard Model', 'quark', 'lepton', 'gauge boson', 'antiparticle'],
  outline: [
    'Particles, antiparticles, quantum numbers',
    'Four interactions; relative strengths',
    'Klein–Gordon equation; virtual quanta and Yukawa range',
  ],
})
