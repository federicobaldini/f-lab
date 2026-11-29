import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Displacement, Velocity and Strain Sensors',
  summary: 'Potentiometers, capacitive, eddy-current, optical and interferometric sensors, encoders, strain gauges and bridges.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/measurements/instrument-characteristics', 'engineering/circuit-theory/network-analysis'],
  tags: ['strain gauge', 'Wheatstone bridge', 'encoder', 'LVDT', 'interferometer'],
  outline: [
    'Displacement sensors; encoders; interferometers',
    'Strain gauges; bridge configurations; temperature compensation',
    'Measuring tension, bending, torsion',
  ],
})
