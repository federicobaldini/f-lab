import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Mass Spectrometry',
  summary: 'Ionisation sources (EI, CI, ESI, MALDI), mass analysers, spectra interpretation and hyphenated GC-MS and LC-MS.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['chemistry/analytical-chemistry/gc-and-hplc'],
  tags: ['mass spectrometry', 'electrospray', 'MALDI', 'time of flight', 'GC-MS'],
  outline: [
    'Ionisation: EI, CI, ESI, MALDI',
    'Analysers: sector, quadrupole, TOF',
    'Fragmentation and interpretation; hyphenation',
  ],
})
