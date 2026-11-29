import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Compressors',
  summary: 'Reciprocating compressors, clearance and volumetric efficiency, multistage compression, rotary compressors.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/energy-systems/turbomachinery-principles'],
  tags: ['compressor', 'volumetric efficiency', 'multistage compression'],
  outline: [
    'Indicator diagram; clearance',
    'Optimal stage pressure ratio; intercooling',
    'Vane, screw, Roots, liquid-ring',
  ],
})
