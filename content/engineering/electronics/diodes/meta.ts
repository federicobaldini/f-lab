import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Diodes and Diode Circuits',
  summary: 'The junction diode, its I–V characteristic, clippers, rectifiers, Zener references and linear power supplies.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/condensed-matter/semiconductors', 'engineering/circuit-theory/network-analysis'],
  tags: ['diode', 'rectifier', 'Zener diode', 'clipper', 'power supply'],
  outline: [
    'Shockley equation; models of the diode',
    'Clippers and rectifiers',
    'Zener references; linear power supplies',
  ],
})
