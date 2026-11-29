import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Phylogenetics and the Molecular Clock',
  summary: 'Trees, monophyly, homology, phylogenetic inference and molecular dating.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/evolution/evolutionary-thought', 'biology/molecular-biology/recombinant-dna'],
  tags: ['phylogenetics', 'phylogenetic tree', 'monophyly', 'molecular clock', 'cladistics'],
  outline: [
    'Trees, clades, mono-, para-, polyphyly',
    'Parsimony, distance and likelihood methods',
    'Molecular clock',
  ],
})
