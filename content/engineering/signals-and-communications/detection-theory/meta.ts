import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Detection and Error Probability',
  summary: 'Optimal detection, matched filters, error probability of binary and M-ary signalling, and radar detection.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/signals-and-communications/noise-and-awgn', 'math/statistics/hypothesis-testing'],
  tags: ['matched filter', 'bit error rate', 'detection theory', 'false alarm'],
  outline: [
    'Binary hypothesis testing; ML and MAP detection',
    'Matched filter; BER of PAM and PSK; figure: BER vs Eb/N0',
    'Radar detection; false alarm and miss',
  ],
})
