import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Canonical Ensemble',
  summary: 'The Boltzmann distribution, the partition function and its link to free energy, with the classical and quantum oscillator.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/statistical-mechanics/microcanonical-ensemble'],
  tags: ['canonical ensemble', 'partition function', 'Boltzmann distribution', 'Gibbs entropy'],
  outline: [
    'System in contact with a reservoir; Boltzmann distribution',
    'Partition function; F = −kT log Z; Gibbs entropy',
    'Classical vs quantum harmonic oscillator',
  ],
})
