import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Distributed System Models',
  summary: 'Client/server, replication, shared memory vs message passing, distributed operating systems and resource management.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/computer-networks/remote-invocation'],
  tags: ['distributed system', 'replication', 'distributed operating system', 'naming'],
  outline: [
    'Models: client/server, peer, replication',
    'Distributed OS; naming and resource management',
    'Distributed file systems',
  ],
})
