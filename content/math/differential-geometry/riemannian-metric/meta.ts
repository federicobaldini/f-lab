import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Metric Tensor',
  summary: 'Riemannian and Lorentzian metrics, raising and lowering indices, lengths, angles and volume.',
  level: 'graduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/differential-geometry/tensors'],
  tags: ['metric tensor', 'Riemannian metric', 'Lorentzian metric', 'index raising'],
  outline: [
    'Metrics and signatures',
    'Raising and lowering indices; volume form',
  ],
})
