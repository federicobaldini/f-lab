import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'DNA and RNA Structure',
  summary: 'Nucleotides, the double helix, base pairing, DNA forms and RNA structures.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['chemistry/organic-chemistry/functional-groups'],
  tags: ['DNA', 'RNA', 'double helix', 'base pairing', 'nucleotide'],
  outline: [
    'Nucleotides and the phosphodiester backbone',
    'Double helix; A, B, Z forms; denaturation',
    'RNA secondary and tertiary structure',
  ],
})
