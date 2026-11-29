import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Diagnostic Imaging',
  summary: 'Physical principles of X-ray radiography and CT, nuclear medicine, ultrasound and MRI.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/medical-physics/radiation-interaction', 'math/fourier-analysis/fourier-transform'],
  tags: ['CT', 'MRI', 'ultrasound', 'nuclear medicine', 'tomography'],
  outline: [
    'X-ray imaging and computed tomography',
    'Nuclear medicine',
    'Ultrasound; MRI (from NMR to k-space)',
  ],
})
