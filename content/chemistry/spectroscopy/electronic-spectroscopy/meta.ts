import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electronic Spectroscopy',
  summary: 'Electronic transitions of molecules, the Franck–Condon principle, vibronic progressions and dissociation energies.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/atomic-and-molecular-physics/molecular-spectra', 'chemistry/physical-chemistry/molecular-electronic-structure'],
  tags: ['Franck-Condon principle', 'vibronic transition', 'electronic spectrum', 'Birge-Sponer'],
  outline: [
    'Transition moment; Condon approximation',
    'Franck–Condon factors; figure: overlap of vibrational wavefunctions',
    'Vibronic progressions; dissociation energies',
  ],
})
