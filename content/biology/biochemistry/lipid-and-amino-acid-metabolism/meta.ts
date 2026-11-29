import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Lipid and Amino Acid Metabolism',
  summary: 'β-oxidation, ketone bodies, fatty acid and cholesterol synthesis, amino acid catabolism and the urea cycle.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['biology/biochemistry/citric-acid-cycle-and-respiration', 'biology/biochemistry/lipids-and-membranes'],
  tags: ['beta-oxidation', 'ketone bodies', 'fatty acid synthesis', 'urea cycle', 'transamination'],
  outline: [
    'β-oxidation; ketone bodies',
    'Fatty acid and cholesterol biosynthesis',
    'Transamination; urea cycle; nucleotide synthesis',
  ],
})
