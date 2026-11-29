import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Blood and Haematopoiesis',
  summary: 'Plasma, red cells, platelets and leukocytes, and their production.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/histology-and-anatomy/connective-tissues'],
  tags: ['blood', 'erythrocyte', 'leukocyte', 'haematopoiesis'],
  outline: [
    'Plasma and formed elements',
    'Haematopoiesis',
  ],
})
