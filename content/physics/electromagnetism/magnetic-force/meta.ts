import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Magnetic Field and the Lorentz Force',
  summary: 'Lorentz force on charges and currents, torque on loops, magnetic moment and the Hall effect.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/electromagnetism/electric-current'],
  tags: ['magnetic field', 'Lorentz force', 'Hall effect', 'magnetic moment'],
  outline: [
    'Lorentz force; cyclotron motion',
    'Force on currents; torque on a loop; magnetic dipole moment',
    'Hall effect',
  ],
})
