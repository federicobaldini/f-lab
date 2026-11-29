import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radioactive Decay',
  summary: 'Decay law, α, β and γ decay, and decay chains.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/nuclear-and-particle-physics/nuclear-structure'],
  tags: ['radioactivity', 'decay law', 'alpha decay', 'beta decay', 'half-life'],
  outline: [
    'Exponential decay law; half-life; chains',
    'α decay as tunnelling (Gamow)',
    'β and γ decay',
  ],
})
