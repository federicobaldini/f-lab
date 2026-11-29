import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Coordination Compounds',
  summary: 'Ligands, coordination numbers and geometries, isomerism, nomenclature, chelate and macrocyclic effects, and stability constants.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['chemistry/inorganic-chemistry/d-block-chemistry', 'chemistry/organic-chemistry/stereochemistry'],
  tags: ['coordination compound', 'ligand', 'chelate effect', 'isomerism', 'stability constant'],
  outline: [
    'Ligands and geometries; nomenclature',
    'Isomerism and chirality',
    'Chelate, macrocyclic and template effects; speciation',
  ],
})
