import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Quantised Field and Jaynes–Cummings',
  summary: 'Fock and coherent states, spontaneous emission and the Jaynes–Cummings model; the dressed atom.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/quantum-optics/bloch-equations', 'physics/quantum-mechanics/harmonic-oscillator'],
  tags: ['Jaynes-Cummings', 'Fock state', 'coherent state', 'dressed atom', 'micromaser'],
  outline: [
    'Field quantisation; Fock and coherent states',
    'Jaynes–Cummings model; collapse and revival',
    'Dressed atom; fluorescence spectrum',
  ],
})
