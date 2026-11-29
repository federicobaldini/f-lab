import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Control Systems: An Overview',
  summary: 'Why feedback makes systems robust, and how frequency-domain tools turn a performance specification into a controller.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['control theory', 'feedback', 'transfer function', 'Bode diagram'],
  outline: [
    'Central question: making a system do what we want despite uncertainty',
    'History: from the governor to frequency-domain design',
    'Map of the subject',
  ],
})
