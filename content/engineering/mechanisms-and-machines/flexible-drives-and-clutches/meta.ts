import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Belts, Chains, Clutches and Brakes',
  summary: 'Belt drives and the Eytelwein equation, chains and hoists, couplings, clutches and brakes.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/mechanisms-and-machines/friction-and-efficiency'],
  tags: ['belt drive', 'Eytelwein equation', 'clutch', 'brake', 'coupling'],
  outline: [
    'Flat and V-belts; Eytelwein; chains; hoists',
    'Couplings and Cardan joint',
    'Friction clutches and brakes',
  ],
})
