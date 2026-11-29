import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radiation Protection',
  summary: 'Principles of radiation protection and quality control in diagnostic radiology.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/medical-physics/radiation-interaction'],
  tags: ['radiation protection', 'quality control', 'ALARA'],
  outline: [
    'Justification, optimisation, limits',
    'Quality control in radiology',
  ],
})
