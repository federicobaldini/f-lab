import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electromagnetic Induction',
  summary: 'Faraday’s and Lenz’s laws, motional EMF, self- and mutual inductance, RL, LC and RLC circuits, and magnetic energy.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['physics/electromagnetism/biot-savart-ampere'],
  tags: ['Faraday law', 'Lenz law', 'inductance', 'RLC circuit', 'magnetic energy'],
  outline: [
    'Faraday’s law; motional EMF; Lenz',
    'Self- and mutual inductance; magnetic energy',
    'RL, LC, RLC circuits',
  ],
})
