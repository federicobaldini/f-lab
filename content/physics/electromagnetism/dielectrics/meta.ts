import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dielectrics',
  summary: 'Polarisation, bound charge, the displacement field D, boundary conditions and energy in dielectrics.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/electromagnetism/conductors', 'physics/electromagnetism/dipoles'],
  tags: ['dielectric', 'polarisation', 'displacement field', 'permittivity'],
  outline: [
    'Polarisation and bound charges',
    'D field; linear and anisotropic dielectrics',
    'Boundary conditions; energy',
  ],
})
