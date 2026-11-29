import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Organelles and Protein Sorting',
  summary: 'ER, Golgi, lysosomes, mitochondria, chloroplasts and peroxisomes, and how proteins reach them: signal sequences, vesicles and SNAREs.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/cell-biology/membranes-and-transport', 'biology/molecular-biology/translation'],
  tags: ['endoplasmic reticulum', 'Golgi apparatus', 'protein sorting', 'vesicle transport', 'chaperone'],
  outline: [
    'Secretory pathway: ER translocation, glycosylation, quality control',
    'Vesicles: COPII, COPI, clathrin; SNAREs; lysosomal targeting',
    'Import into mitochondria, chloroplasts, peroxisomes; chaperones and folding',
  ],
})
