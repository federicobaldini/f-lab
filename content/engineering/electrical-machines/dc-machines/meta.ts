import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'DC Machines',
  summary: 'Structure, commutation and armature reaction, excitation types, equations, characteristics and speed control.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/electrical-machines/electromechanical-conversion'],
  tags: ['DC machine', 'commutator', 'armature reaction', 'speed control'],
  outline: [
    'Structure and commutation; interpoles and compensating windings',
    'Separately and series excited machines; equations',
    'Characteristics; speed control',
  ],
})
