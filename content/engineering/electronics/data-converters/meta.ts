import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'A/D and D/A Converters',
  summary: 'DAC and ADC architectures, resolution and errors, and switched-capacitor filters.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/electronics/op-amps', 'math/fourier-analysis/sampling'],
  tags: ['ADC', 'DAC', 'switched capacitor', 'resolution'],
  outline: [
    'DAC architectures',
    'ADC architectures: flash, SAR, sigma-delta',
    'Switched-capacitor filters',
  ],
})
