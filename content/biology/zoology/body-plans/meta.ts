import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Animal Body Plans and Development',
  summary: 'Germ layers, symmetry, body cavities, protostomes and deuterostomes, and the origin of animals.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['biology/cell-biology/stem-cells-and-differentiation'],
  tags: ['body plan', 'germ layers', 'coelom', 'protostome', 'deuterostome'],
  outline: [
    'Origin of animals',
    'Germ layers, symmetry, coelom',
    'Protostomes and deuterostomes',
  ],
})
