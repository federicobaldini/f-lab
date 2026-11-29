import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Synchronous Machines',
  summary: 'Round-rotor and salient-pole machines, phasor diagrams, operation on an infinite bus, stability and damper windings.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/electrical-machines/rotating-fields'],
  tags: ['synchronous machine', 'synchronous reactance', 'salient pole', 'power angle', 'infinite bus'],
  outline: [
    'Behn–Eschenburg model; synchronous reactance',
    'Salient poles: two-axis theory',
    'Power–angle curve; stability; damper windings',
  ],
})
