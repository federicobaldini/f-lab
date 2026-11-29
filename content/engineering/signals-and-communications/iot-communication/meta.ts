import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'IoT Links and MAC Protocols',
  summary: 'Low-power packet links, synchronisation, RFID, error control (FEC and ARQ) and contention-based medium access.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['engineering/signals-and-communications/detection-theory', 'engineering/computer-networks/link-layer'],
  tags: ['Internet of Things', 'RFID', 'ARQ', 'ALOHA', 'MAC protocol'],
  outline: [
    'PPM packet links; energy detection; synchronisation',
    'RFID systems',
    'FEC and ARQ; ALOHA and CSMA throughput',
  ],
})
