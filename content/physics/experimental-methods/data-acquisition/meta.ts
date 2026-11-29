import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sensors and Data Acquisition',
  summary: 'Sensors and transducers, analog and digital signals, ADCs, sampling, triggers and buffered acquisition.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/experimental-methods/measurement-and-uncertainty', 'math/fourier-analysis/sampling'],
  tags: ['data acquisition', 'ADC', 'sensor', 'trigger', 'aliasing'],
  outline: [
    'Transducers; measurement chain; resolution',
    'ADCs; sampling; aliasing',
    'Triggers and buffered acquisition; LabVIEW and Arduino examples',
  ],
})
