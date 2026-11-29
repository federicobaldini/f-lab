import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Closed-Loop Models of the Circulation',
  summary: 'Guyton’s model of cardiac output and venous return, and parameter estimation in vivo.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/biomedical-engineering/haemodynamics'],
  tags: ['Guyton model', 'venous return', 'cardiac output', 'circulation model'],
  outline: [
    'Cardiac output and venous return curves',
    'Guyton’s closed-loop model',
    'In vivo parameter estimation',
  ],
})
