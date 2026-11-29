import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'UDP and TCP',
  summary: 'Ports, UDP, and TCP’s reliable delivery, flow control and congestion control.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/computer-networks/network-layer'],
  tags: ['TCP', 'UDP', 'congestion control', 'flow control', 'port'],
  outline: [
    'Ports and multiplexing; UDP',
    'TCP: ACKs, retransmission, sliding window',
    'Congestion control; figure: the TCP sawtooth',
  ],
})
