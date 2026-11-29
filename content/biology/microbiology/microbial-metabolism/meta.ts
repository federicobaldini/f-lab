import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Microbial Metabolism',
  summary: 'Respiration, fermentation, phototrophy and chemolithotrophy, and metabolic regulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/microbiology/prokaryotic-cell', 'biology/biochemistry/citric-acid-cycle-and-respiration'],
  tags: ['fermentation', 'anaerobic respiration', 'phototrophy', 'chemolithotrophy'],
  outline: [
    'Chemoorganotrophy: respiration and fermentation',
    'Phototrophy; chemolithotrophy',
    'Regulation',
  ],
})
