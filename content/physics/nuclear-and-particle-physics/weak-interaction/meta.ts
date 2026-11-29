import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Weak Interaction',
  summary: 'β decay and the neutrino, universality, parity violation, the electroweak theory and the Higgs mechanism (qualitative).',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/nuclear-and-particle-physics/standard-model', 'physics/nuclear-and-particle-physics/radioactivity'],
  tags: ['weak interaction', 'parity violation', 'neutrino', 'W boson', 'Higgs mechanism'],
  outline: [
    'Fermi theory; W exchange; universality',
    'Parity violation (Wu experiment)',
    'Electroweak unification; Higgs mechanism; flavour mixing (qualitative)',
  ],
})
