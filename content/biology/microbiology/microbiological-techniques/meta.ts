import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Microbiological Techniques',
  summary: 'Culture media, isolation, identification, plant–microbe interactions and applications in bioremediation and vaccine production.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['biology/microbiology/microbial-growth', 'biology/microbiology/microbial-metabolism'],
  tags: ['culture media', 'isolation', 'identification', 'bioremediation', 'mycorrhizae'],
  outline: [
    'Selective and differential media; biochemical tests',
    'Plant–microbe interactions; biological control',
    'Cell and virus culture; bioremediation; vaccines',
  ],
})
