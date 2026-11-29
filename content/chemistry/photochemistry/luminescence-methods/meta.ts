import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Luminescence Methods',
  summary: 'Spectrofluorimetry, time-resolved methods and single-photon counting, anisotropy and fluorescence microscopy.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/photochemistry/excited-states'],
  tags: ['spectrofluorimetry', 'time-correlated single photon counting', 'fluorescence anisotropy', 'fluorescence microscopy'],
  outline: [
    'Emission and excitation spectra',
    'Lifetime measurement; TCSPC',
    'Anisotropy; bioimaging and super-resolution',
  ],
})
