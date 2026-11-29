import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Biophysics and Neural Models',
  summary: 'Physical views of cells and organs, the nervous system, and neural-network models of learning.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/electromagnetism/electric-current'],
  tags: ['biophysics', 'neuron model', 'neural network', 'membrane potential'],
  outline: [
    'Structure and function from a physical viewpoint',
    'Membrane potential; neuron models',
    'Neural networks and learning algorithms',
  ],
})
