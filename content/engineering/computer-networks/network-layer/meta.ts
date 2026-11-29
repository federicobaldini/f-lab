import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'IP and Routing',
  summary: 'Datagram vs virtual-circuit networks, IPv4 addressing, routing tables, NAT and IPv6.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/computer-networks/link-layer'],
  tags: ['IP', 'routing', 'IPv4', 'IPv6', 'NAT', 'subnet'],
  outline: [
    'Datagram vs connection-oriented networks',
    'IPv4 addresses and subnets; routing tables',
    'NAT; IPv6 overview; routing algorithms',
  ],
})
