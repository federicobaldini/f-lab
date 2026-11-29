import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Chain Polymerisation',
  summary: 'Free-radical, ionic and controlled radical polymerisation, copolymerisation and stereospecific catalysis.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/polymers/polymer-structure', 'chemistry/chemical-kinetics/reaction-mechanisms-kinetics'],
  tags: ['radical polymerisation', 'living polymerisation', 'Ziegler-Natta', 'copolymerisation'],
  outline: [
    'Radical kinetics; chain transfer',
    'Ionic and controlled radical polymerisation',
    'Copolymerisation; stereospecific (Ziegler–Natta) polymerisation',
  ],
})
