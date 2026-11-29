import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Nervous Tissue',
  summary: 'Neurons, myelin, glia, synapses and sensory and motor endings.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/cell-biology/membranes-and-transport'],
  tags: ['neuron', 'myelin', 'glia', 'synapse'],
  outline: [
    'Neuron types; myelinated fibres',
    'Chemical and electrical synapses',
    'Glia; sensory and motor endings',
  ],
})
