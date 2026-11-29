import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Comparative Vertebrate Anatomy',
  summary: 'Homology and homoplasy, chordate and craniate phylogeny, and the vertebrate organ systems compared.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/zoology/chordates', 'biology/evolution/phylogenetics'],
  tags: ['comparative anatomy', 'homology', 'vertebrate', 'craniate', 'skull'],
  outline: [
    'Homology vs homoplasy; synapomorphies of chordates and craniates',
    'Comparative embryology',
    'Integument, skeleton, nervous, digestive, respiratory, circulatory, excretory, reproductive systems',
  ],
})
