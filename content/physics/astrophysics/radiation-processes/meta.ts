import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radiation Processes',
  summary: 'Blackbody, synchrotron and bremsstrahlung emission, and the 21 cm line.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/statistical-mechanics/blackbody-and-phonons', 'physics/waves-and-optics/electromagnetic-waves'],
  tags: ['blackbody', 'synchrotron radiation', 'bremsstrahlung', '21 cm line'],
  outline: [
    'Blackbody emission',
    'Synchrotron and bremsstrahlung',
    'Line emission; 21 cm and X-ray probes of gas',
  ],
})
