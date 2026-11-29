import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Raman Spectroscopy',
  summary: 'Polarisability and Raman selection rules, rotational and vibrational Raman spectra, and nuclear-spin statistics.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/atomic-and-molecular-physics/molecular-spectra', 'chemistry/physical-chemistry/molecular-symmetry'],
  tags: ['Raman spectroscopy', 'polarisability', 'selection rules', 'nuclear spin statistics'],
  outline: [
    'Polarisability and selection rules',
    'Rotational and vibrational Raman',
    'Nuclear-spin statistics; mutual exclusion',
  ],
})
