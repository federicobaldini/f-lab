import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Systematic Treatment of Ionic Equilibria',
  summary: 'Mass and charge balances, activity, polyprotic acids, buffers and speciation diagrams.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/general-chemistry/acids-and-bases'],
  tags: ['ionic equilibrium', 'activity coefficient', 'speciation diagram', 'polyprotic acid'],
  outline: [
    'Mass and charge balances',
    'Activity and Debye–Hückel',
    'Polyprotic acids; speciation diagrams',
  ],
})
