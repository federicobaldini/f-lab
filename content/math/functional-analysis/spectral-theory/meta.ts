import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Spectral Theory',
  summary: 'Spectrum and resolvent, the spectral theorem for compact self-adjoint operators, and continuous spectrum.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/functional-analysis/operators', 'math/linear-algebra/spectral-theorem'],
  tags: ['spectrum', 'resolvent', 'spectral theorem', 'compact operator', 'eigenvalue'],
  outline: [
    'Spectrum: point, continuous, residual',
    'Spectral theorem for compact self-adjoint operators',
    'Sturm–Liouville problems as an application',
  ],
})
