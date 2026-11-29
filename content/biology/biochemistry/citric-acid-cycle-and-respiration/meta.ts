import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Citric Acid Cycle and Oxidative Phosphorylation',
  summary: 'Pyruvate dehydrogenase, the TCA cycle, the respiratory chain and chemiosmotic ATP synthesis.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['biology/biochemistry/glycolysis-and-gluconeogenesis'],
  tags: ['citric acid cycle', 'oxidative phosphorylation', 'ATP synthase', 'chemiosmosis', 'electron transport chain'],
  outline: [
    'Pyruvate dehydrogenase; TCA cycle',
    'Respiratory complexes; proton-motive force',
    'ATP synthase; shuttles; P/O ratio',
  ],
})
