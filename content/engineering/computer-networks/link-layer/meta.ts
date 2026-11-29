import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Link Layer and LANs',
  summary: 'Ethernet and CSMA/CD, Wi-Fi and CSMA/CA, MAC addresses, hubs and switches.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/computer-networks/layered-architectures'],
  tags: ['Ethernet', 'CSMA/CD', 'Wi-Fi', 'MAC address', 'switch'],
  outline: [
    'Framing and error detection',
    'Ethernet and CSMA/CD; switches',
    'IEEE 802.11 and CSMA/CA',
  ],
})
