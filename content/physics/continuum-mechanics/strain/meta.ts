import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Deformation and Strain',
  summary: 'Material and spatial descriptions, the material derivative, the strain tensor and infinitesimal rotations.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/continuum-mechanics/cartesian-tensors'],
  tags: ['strain tensor', 'material derivative', 'Lagrangian', 'Eulerian', 'deformation'],
  outline: [
    'Continuum hypothesis; representative elementary volume',
    'Lagrangian vs Eulerian; material derivative',
    'Strain tensor: principal strains, isotropic and deviatoric parts',
  ],
})
