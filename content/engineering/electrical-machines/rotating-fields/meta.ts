import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Windings and Rotating Magnetic Fields',
  summary: 'Distributed windings and the Galileo Ferraris rotating field.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/electrical-machines/electromechanical-conversion'],
  tags: ['rotating magnetic field', 'winding', 'Ferraris field'],
  outline: [
    'Distributed windings; MMF',
    'Rotating field from three-phase currents; figure: rotating MMF',
  ],
})
