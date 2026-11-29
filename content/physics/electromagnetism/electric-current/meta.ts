import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electric Current and Circuits',
  summary: 'Current density, continuity equation, Ohm’s law, Joule heating, EMF, Kirchhoff’s laws and RC circuits.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/electromagnetism/electric-potential'],
  tags: ['current density', 'Ohm law', 'continuity equation', 'EMF', 'Kirchhoff laws', 'RC circuit'],
  outline: [
    'Current density and the continuity equation',
    'Ohm’s law (microscopic and macroscopic); Joule effect',
    'EMF; Kirchhoff’s laws; RC charge and discharge',
  ],
})
