import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Phase-Locked Loops',
  summary: 'Phase detectors, loop filters and VCOs, lock range and applications in clock generation and demodulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 14,
  prerequisites: ['engineering/electronics/oscillators', 'engineering/control-systems/frequency-response'],
  tags: ['PLL', 'phase-locked loop', 'VCO', 'frequency synthesis'],
  outline: [
    'Building blocks',
    'Linearised loop dynamics',
    'Frequency synthesis and clock recovery',
  ],
})
