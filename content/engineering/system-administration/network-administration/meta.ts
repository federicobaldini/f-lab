import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Network Configuration and Filtering',
  summary: 'Interfaces and routing, monitoring connections, sniffing traffic and packet filtering.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/computer-networks/transport-layer', 'engineering/system-administration/local-administration'],
  tags: ['firewall', 'packet filtering', 'routing table', 'sniffing'],
  outline: [
    'Interface and routing configuration',
    'Connection monitoring; traffic capture',
    'Packet filtering (iptables/nftables)',
  ],
})
