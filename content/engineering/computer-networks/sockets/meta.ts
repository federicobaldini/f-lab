import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sockets and Client–Server Programming',
  summary: 'The socket API in C and Java, connection-oriented and datagram servers, and concurrent servers.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/computer-networks/transport-layer', 'engineering/operating-systems/processes-and-threads'],
  tags: ['socket', 'client-server', 'concurrent server', 'Berkeley sockets'],
  outline: [
    'Stream and datagram sockets',
    'Iterative and concurrent servers',
    'Sockets in C (UNIX) and Java',
  ],
})
