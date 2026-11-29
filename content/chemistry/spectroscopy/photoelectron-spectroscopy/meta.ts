import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Photoelectron Spectroscopy',
  summary: 'Koopmans’ theorem and what photoelectron spectra show about orbital energies.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/physical-chemistry/molecular-electronic-structure'],
  tags: ['photoelectron spectroscopy', 'Koopmans theorem', 'ionisation energy'],
  outline: [
    'Koopmans’ theorem',
    'Spectra of H₂O and N₂',
  ],
})
