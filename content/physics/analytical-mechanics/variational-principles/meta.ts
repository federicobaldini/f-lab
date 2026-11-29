import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hamilton’s Principle',
  summary: 'Calculus of variations, the action functional, and Lagrange’s equations as its stationarity condition.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/analytical-mechanics/lagrangian-mechanics'],
  tags: ['calculus of variations', 'action', 'Hamilton principle', 'brachistochrone'],
  outline: [
    'Functionals and the Euler–Lagrange equation',
    'Hamilton’s principle of stationary action',
    'Brachistochrone and geodesics',
  ],
})
