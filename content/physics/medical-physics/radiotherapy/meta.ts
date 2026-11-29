import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radiotherapy',
  summary: 'Conventional and conformal radiotherapy and how dose is shaped to a tumour.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/medical-physics/radiation-interaction'],
  tags: ['radiotherapy', 'conformal therapy', 'treatment planning'],
  outline: [
    'Beams and depth–dose curves',
    'Conformal and intensity-modulated therapy',
  ],
})
