import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gear Trains',
  summary: 'Ordinary and epicyclic trains, the Willis formula, gearboxes and the differential.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/mechanisms-and-machines/gears'],
  tags: ['gear train', 'epicyclic gear', 'Willis formula', 'differential'],
  outline: [
    'Ordinary trains and gearboxes',
    'Epicyclic trains; Willis formula',
    'Differential; efficiency of trains',
  ],
})
