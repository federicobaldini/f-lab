import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Protein Crystallography',
  summary: 'Crystallising proteins, phasing, model building and validation, and time-resolved crystallography.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['chemistry/crystallography/single-crystal-diffraction', 'biology/biochemistry/amino-acids-and-proteins'],
  tags: ['protein crystallography', 'Protein Data Bank', 'molecular replacement', 'time-resolved crystallography'],
  outline: [
    'Protein crystals',
    'Phasing: molecular replacement, anomalous scattering',
    'Validation; PDB; time-resolved methods',
  ],
})
