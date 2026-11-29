import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Aldehydes and Ketones',
  summary: 'Nucleophilic addition, Grignard and hydride reagents, acetals, imines and enamines, and reductive amination.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['chemistry/organic-chemistry/alcohols-ethers-amines'],
  tags: ['carbonyl', 'nucleophilic addition', 'Grignard reagent', 'acetal', 'imine'],
  outline: [
    'Structure of C=O; nucleophilic addition',
    'Organometallics and hydrides',
    'Acetals, imines, enamines; reductive amination',
  ],
})
