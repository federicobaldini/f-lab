import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Tumour Pathology',
  summary: 'Benign and malignant tumours, carcinogenesis, invasion and metastasis, grading, staging and molecular markers.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/immunology-and-pathology/cell-injury', 'biology/genetics/cancer-genetics'],
  tags: ['tumour', 'carcinogenesis', 'metastasis', 'staging', 'molecular marker'],
  outline: [
    'Classification; benign vs malignant',
    'Carcinogenesis; invasion; metastasis',
    'Grading, staging, molecular diagnostics',
  ],
})
