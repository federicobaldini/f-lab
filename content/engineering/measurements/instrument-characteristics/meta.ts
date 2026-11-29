import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Static and Dynamic Characteristics of Instruments',
  summary: 'Calibration, sensitivity, linearity, hysteresis and resolution; first- and second-order dynamic response.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/experimental-methods/measurement-and-uncertainty', 'engineering/control-systems/time-response'],
  tags: ['calibration', 'sensitivity', 'dynamic response', 'linearity', 'hysteresis'],
  outline: [
    'Static characteristics',
    'First- and second-order instruments; step and frequency response',
    'Experimental identification',
  ],
})
