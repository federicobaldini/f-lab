import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Laboratory Instrumentation',
  summary: 'Oscilloscopes, function generators, multimeters, photodiodes and detectors.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/experimental-methods/data-acquisition', 'engineering/circuit-theory/sinusoidal-steady-state'],
  tags: ['oscilloscope', 'multimeter', 'function generator', 'photodiode'],
  outline: [
    'Analog and digital oscilloscopes: sensitivity, bandwidth, trigger',
    'Generators and multimeters; loading effects',
    'Photodiodes and radiation detectors',
  ],
})
