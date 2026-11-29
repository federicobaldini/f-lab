import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Instrument Transformers and Current Sensors',
  summary: 'Voltage and current transformers, Rogowski coils and field-nulling transducers.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/measurements/electrical-measurements', 'engineering/circuit-theory/magnetic-circuits'],
  tags: ['current transformer', 'voltage transformer', 'Rogowski coil'],
  outline: [
    'VT and CT; errors',
    'Rogowski coils; Hall and fluxgate sensors',
  ],
})
