import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Chromosomes and Sex Linkage',
  summary: 'The chromosome theory of inheritance, sex determination, sex linkage and dosage compensation.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/genetics/mendelian-inheritance', 'biology/cell-biology/cell-cycle'],
  tags: ['chromosome theory', 'sex linkage', 'sex determination', 'dosage compensation'],
  outline: [
    'Morgan and Bridges; nondisjunction as proof',
    'Sex determination systems',
    'X inactivation and dosage compensation',
  ],
})
