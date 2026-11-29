import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Many-Electron Atoms and the Periodic Table',
  summary: 'Central-field approximation, Hartree–Fock, the aufbau principle, LS and jj coupling and X-ray spectra.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/atomic-and-molecular-physics/helium'],
  tags: ['Hartree-Fock', 'periodic table', 'LS coupling', 'Hund rules', 'Moseley law'],
  outline: [
    'Central-field approximation; Hartree–Fock; Slater determinants',
    'Shell structure and the periodic table',
    'LS and jj coupling; Hund’s rules; X-ray spectra and Moseley',
  ],
})
