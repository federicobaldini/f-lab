import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Diversity of Algae and Land Plants',
  summary: 'Cyanobacteria and algae, bryophytes, ferns, gymnosperms and angiosperms, with their main families and lichens.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['biology/plant-biology/plant-cell', 'biology/evolution/phylogenetics'],
  tags: ['plant diversity', 'algae', 'bryophytes', 'angiosperms', 'lichens'],
  outline: [
    'Cyanobacteria and algal lineages; endosymbiosis',
    'Bryophytes, pteridophytes, gymnosperms',
    'Angiosperms and main families; lichens; herbaria',
  ],
})
