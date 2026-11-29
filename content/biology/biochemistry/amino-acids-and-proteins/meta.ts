import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Amino Acids and Protein Structure',
  summary: 'Amino acids and the peptide bond, primary to quaternary structure, and folding.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['chemistry/organic-chemistry/functional-groups'],
  tags: ['amino acid', 'peptide bond', 'protein structure', 'protein folding'],
  outline: [
    'Amino acids; zwitterions; isoelectric point',
    'Secondary, tertiary, quaternary structure',
    'Folding and denaturation',
  ],
})
