import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'System Administration: An Overview',
  summary: 'How systems are configured, monitored and kept running, with security as the guiding thread.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['system administration', 'security', 'Linux', 'cryptography'],
  outline: [
    'Central question: keeping systems correct, secure and available',
    'History: from UNIX administration to large managed networks',
    'Map of the subject',
  ],
})
