import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Plant Reproduction, Development and Hormones',
  summary: 'The angiosperm life cycle, embryogenesis and germination, growth and differentiation, and plant hormones.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['biology/plant-biology/plant-anatomy', 'biology/cell-biology/cell-signalling'],
  tags: ['plant hormone', 'auxin', 'germination', 'plant development', 'tissue culture'],
  outline: [
    'Angiosperm life cycle; embryogenesis; seeds',
    'Auxin, cytokinins, gibberellins, ABA, ethylene',
    'In vitro culture and plant biotechnology',
  ],
})
