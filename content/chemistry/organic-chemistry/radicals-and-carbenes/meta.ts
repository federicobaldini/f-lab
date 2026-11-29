import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radicals, Carbenes and Nitrenes',
  summary: 'Radical stability and reactivity, radical halogenation and chain reactions, carbenes and cyclopropanation.',
  level: 'undergraduate',
  status: 'planned',
  order: 15,
  prerequisites: ['chemistry/organic-chemistry/reaction-mechanisms'],
  tags: ['radical', 'chain reaction', 'carbene', 'cyclopropanation'],
  outline: [
    'Radical stability; halogenation selectivity',
    'Persistent and transient radicals; ketyls',
    'Carbenes, N-heterocyclic carbenes, nitrenes',
  ],
})
