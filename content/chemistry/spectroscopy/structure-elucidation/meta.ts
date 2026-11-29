import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Structure Elucidation',
  summary: 'Combining NMR, MS and IR spectra to identify an organic compound.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['chemistry/spectroscopy/nmr-spectroscopy', 'chemistry/analytical-chemistry/mass-spectrometry'],
  tags: ['structure elucidation', 'spectral interpretation', 'IR spectroscopy'],
  outline: [
    'Characteristic IR bands',
    'Combined NMR and MS interpretation',
    'Worked identification problems',
  ],
})
