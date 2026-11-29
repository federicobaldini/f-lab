import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Synaptic Transmission and Integration',
  summary: 'Chemical and electrical synapses, neurotransmitters, postsynaptic potentials and neuronal integration.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/physiology/action-potential'],
  tags: ['synapse', 'neurotransmitter', 'postsynaptic potential', 'neural integration'],
  outline: [
    'Release and quantal transmission',
    'EPSPs, IPSPs and summation',
    'Neuromodulation',
  ],
})
