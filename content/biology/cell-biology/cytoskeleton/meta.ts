import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Cytoskeleton and Motor Proteins',
  summary: 'Actin filaments, microtubules and intermediate filaments, motor proteins, cilia and flagella.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/cell-biology/cells-and-microscopy'],
  tags: ['cytoskeleton', 'actin', 'microtubule', 'myosin', 'kinesin', 'cilia'],
  outline: [
    'Polymerisation dynamics of actin and tubulin',
    'Myosin, kinesin, dynein',
    'Cilia and flagella',
  ],
})
