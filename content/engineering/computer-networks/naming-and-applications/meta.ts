import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Naming and Application Protocols',
  summary: 'DNS, remote terminals, file transfer, mail, and delay-tolerant networking.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/computer-networks/transport-layer'],
  tags: ['DNS', 'naming', 'SMTP', 'FTP', 'delay-tolerant networking'],
  outline: [
    'DNS and naming systems',
    'Synchronous and asynchronous services',
    'Challenged networks and DTN',
  ],
})
