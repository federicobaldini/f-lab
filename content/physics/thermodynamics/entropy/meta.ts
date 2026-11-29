import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Entropy',
  summary: 'Clausius’ theorem, entropy as a state function, entropy changes in irreversible processes and the growth of entropy of the universe.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/thermodynamics/second-law'],
  tags: ['entropy', 'Clausius inequality', 'irreversibility', 'Gibbs paradox'],
  outline: [
    'Clausius’ theorem; entropy as a state function',
    'Entropy of gases, condensed phases, phase changes; free expansion',
    'Entropy of the universe; degradation of energy; TdS relation',
  ],
})
