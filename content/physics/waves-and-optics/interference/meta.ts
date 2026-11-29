import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Interference',
  summary: 'Young’s double slit, optical path, coherence, thin films and N coherent sources.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/waves-and-optics/electromagnetic-waves'],
  tags: ['interference', 'double slit', 'coherence', 'thin film', 'optical path'],
  outline: [
    'Double slit and intensity pattern',
    'Thin films and wedges',
    'N sources: principal and secondary maxima',
  ],
})
