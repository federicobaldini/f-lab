import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Chromosomal Mutations',
  summary: 'Aneuploidy and polyploidy, deletions, duplications, inversions and translocations, and their consequences.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['biology/genetics/chromosome-theory'],
  tags: ['aneuploidy', 'translocation', 'polyploidy', 'trisomy', 'chromosomal abnormality'],
  outline: [
    'Numerical changes: aneuploidy, polyploidy',
    'Structural changes',
    'Human syndromes; rearrangements in cancer',
  ],
})
