import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cell Signalling',
  summary: 'Receptors and second messengers: G-protein-coupled receptors, receptor tyrosine kinases, Ras/MAPK, JAK/STAT and PI3K pathways.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['biology/cell-biology/membranes-and-transport', 'biology/biochemistry/enzymes'],
  tags: ['cell signalling', 'GPCR', 'second messenger', 'receptor tyrosine kinase', 'MAPK'],
  outline: [
    'GPCRs, G proteins, cAMP, IP3/DAG, Ca²⁺',
    'Receptor tyrosine kinases; Ras/MAPK; JAK/STAT; PI3K',
    'Integrins and Rho GTPases',
  ],
})
