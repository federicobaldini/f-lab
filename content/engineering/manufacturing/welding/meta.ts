import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Welding and Joining',
  summary: 'Arc physics and processes, heat input and the heat-affected zone, resistance welding and brazing.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/materials-engineering/heat-treatments'],
  tags: ['welding', 'arc welding', 'heat-affected zone', 'brazing', 'resistance welding'],
  outline: [
    'Arc physics; SMAW, TIG, MIG/MAG, submerged arc',
    'Thermal cycles; HAZ; cracking; distortion',
    'Resistance welding; brazing and soldering',
  ],
})
