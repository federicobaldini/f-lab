import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Protein Analysis Methods',
  summary: 'Fractionation, chromatography, electrophoresis, Western blot, ELISA and mass spectrometry of proteins.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/biochemistry/amino-acids-and-proteins'],
  tags: ['electrophoresis', 'chromatography', 'Western blot', 'ELISA', 'proteomics'],
  outline: [
    'Purification and chromatography',
    'SDS-PAGE, Western blot, ELISA',
    'Proteomics and bioinformatics',
  ],
})
