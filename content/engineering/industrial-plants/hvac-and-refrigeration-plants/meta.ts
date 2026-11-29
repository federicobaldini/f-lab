import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'HVAC and Refrigeration Plants',
  summary: 'Heating systems, air conditioning sizing, cold stores and refrigeration plants.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/applied-thermodynamics/psychrometrics', 'engineering/applied-thermodynamics/power-and-refrigeration-cycles'],
  tags: ['HVAC', 'cold store', 'refrigeration plant', 'heating system'],
  outline: [
    'Hot-water and hot-air systems',
    'Summer and winter air conditioning',
    'Cold stores; single- and two-stage refrigeration',
  ],
})
