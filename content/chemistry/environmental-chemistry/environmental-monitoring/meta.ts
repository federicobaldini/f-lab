import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sampling, Monitoring and Regulation',
  summary: 'Environmental sampling and analysis, sensors for pollutants and radioactivity, and environmental legislation.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/analytical-chemistry/sampling-and-preparation'],
  tags: ['environmental monitoring', 'sensors', 'environmental law'],
  outline: [
    'Sampling strategies',
    'Sensors for gases and radioactivity',
    'Regulatory limits',
  ],
})
