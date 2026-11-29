import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dynamics of Machines',
  summary: 'Reduced inertia and forces, the equation of motion of one-DOF machines, transients, steady state, flywheels and speed regulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/mechanisms-and-machines/kinetostatics', 'physics/analytical-mechanics/lagrangian-mechanics'],
  tags: ['machine dynamics', 'flywheel', 'reduced moment of inertia', 'speed regulation'],
  outline: [
    'Reduction of forces and inertias',
    'Start-up and braking transients',
    'Periodic regime; flywheel sizing',
  ],
})
