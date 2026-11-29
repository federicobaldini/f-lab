import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pericyclic Reactions',
  summary: 'Cycloadditions, electrocyclic and sigmatropic reactions, frontier orbitals and the Woodward–Hoffmann rules.',
  level: 'undergraduate',
  status: 'planned',
  order: 14,
  prerequisites: ['chemistry/organic-chemistry/aromatic-chemistry', 'chemistry/physical-chemistry/huckel-theory'],
  tags: ['pericyclic reaction', 'Diels-Alder', 'Woodward-Hoffmann rules', 'frontier orbitals'],
  outline: [
    'Diels–Alder; endo rule; 1,3-dipolar cycloadditions',
    'Electrocyclic reactions; conrotatory vs disrotatory',
    'Sigmatropic shifts; FMO and orbital-symmetry rules',
  ],
})
