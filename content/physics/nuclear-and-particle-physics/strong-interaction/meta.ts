import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quarks and the Strong Interaction',
  summary: 'Isospin, colour, the quark model of mesons and baryons, confinement and asymptotic freedom.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/nuclear-and-particle-physics/standard-model'],
  tags: ['quark model', 'colour charge', 'isospin', 'confinement', 'asymptotic freedom', 'hadron'],
  outline: [
    'Isospin and flavour; the Ω⁻ and colour',
    'Mesons and baryons; OZI rule',
    'Gluons; confinement and asymptotic freedom',
  ],
})
