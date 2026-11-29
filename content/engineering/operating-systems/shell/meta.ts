import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Shell',
  summary: 'Commands as filters, pipes and redirection, expansion and shell scripts.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['engineering/operating-systems/processes-and-threads', 'engineering/operating-systems/message-passing'],
  tags: ['shell', 'bash', 'pipe', 'redirection', 'script'],
  outline: [
    'Commands as filters; pipes and redirection',
    'Metacharacter expansion; quoting',
    'Control structures and scripts',
  ],
})
