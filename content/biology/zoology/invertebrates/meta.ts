import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Invertebrate Phyla',
  summary: 'Sponges, cnidarians, flatworms, nematodes, annelids, molluscs, arthropods, echinoderms and smaller phyla.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/zoology/body-plans', 'biology/evolution/phylogenetics'],
  tags: ['invertebrates', 'arthropods', 'molluscs', 'cnidarians', 'echinoderms'],
  outline: [
    'Porifera, Cnidaria, Ctenophora',
    'Lophotrochozoa and Ecdysozoa',
    'Echinoderms and hemichordates',
  ],
})
