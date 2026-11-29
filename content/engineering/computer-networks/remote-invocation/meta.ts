import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'RPC and Remote Objects',
  summary: 'Remote procedure call, marshalling, and Java RMI.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/computer-networks/sockets'],
  tags: ['RPC', 'RMI', 'marshalling', 'middleware'],
  outline: [
    'RPC semantics; stubs and marshalling',
    'Java RMI',
  ],
})
