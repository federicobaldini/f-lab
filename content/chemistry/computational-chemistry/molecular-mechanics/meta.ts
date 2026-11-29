import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Molecular Mechanics and Force Fields',
  summary: 'Bonded and non-bonded terms, parametrisation, conformational search and energy minimisation.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['chemistry/organic-chemistry/conformations', 'math/multivariable-calculus/taylor-and-extrema'],
  tags: ['force field', 'molecular mechanics', 'energy minimisation', 'conformer search'],
  outline: [
    'Stretch, bend, torsion, electrostatics, van der Waals',
    'Parametrisation; reactive force fields',
    'Minimisation and conformer search',
  ],
})
