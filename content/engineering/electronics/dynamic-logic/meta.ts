import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dynamic and Advanced CMOS Logic',
  summary: 'Ratioed and pass-transistor logic, precharge–evaluate dynamic logic, domino logic and power dissipation.',
  level: 'undergraduate',
  status: 'planned',
  order: 12,
  prerequisites: ['engineering/electronics/cmos-logic'],
  tags: ['dynamic logic', 'domino logic', 'pass-transistor logic', 'power dissipation'],
  outline: [
    'Pseudo-nMOS and pass-transistor logic',
    'Dynamic logic; charge sharing; domino',
    'Static and dynamic power',
  ],
})
