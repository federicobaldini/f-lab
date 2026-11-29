import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Muscle Tissue',
  summary: 'Skeletal, cardiac and smooth muscle: sarcomeres, the actin–myosin cycle and excitation–contraction coupling.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/cell-biology/cytoskeleton'],
  tags: ['muscle', 'sarcomere', 'actin-myosin', 'skeletal muscle', 'smooth muscle'],
  outline: [
    'Myofibril and sarcomere',
    'Sliding filaments; sarcoplasmic reticulum',
    'Cardiac and smooth muscle',
  ],
})
