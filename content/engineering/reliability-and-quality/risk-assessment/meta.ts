import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Risk Assessment and Safety Regulation',
  summary: 'Hazard identification, risk analysis and assessment, and the legal and organisational frame of workplace and plant safety.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/reliability-and-quality/failure-analysis'],
  tags: ['risk assessment', 'hazard', 'safety', 'risk matrix'],
  outline: [
    'Hazard identification; risk = probability × consequence',
    'Safety organisation and regulations',
    'Safety checks on electrical installations',
  ],
})
