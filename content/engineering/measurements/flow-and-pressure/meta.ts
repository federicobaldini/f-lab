import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Flow and Pressure Measurement',
  summary: 'Pressure transducers and flowmeters in process plants.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/measurements/instrument-characteristics', 'engineering/fluid-mechanics/bernoulli-applications'],
  tags: ['pressure transducer', 'flowmeter', 'process instrumentation'],
  outline: [
    'Pressure sensors',
    'Differential-pressure, turbine, electromagnetic, Coriolis flowmeters',
  ],
})
