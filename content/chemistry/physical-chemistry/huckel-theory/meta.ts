import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hückel Theory',
  summary: 'The Hückel method for π systems: ethylene, allyl, butadiene, benzene and cyclobutadiene; charges and bond orders.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/physical-chemistry/molecular-electronic-structure', 'math/linear-algebra/eigenvalues'],
  tags: ['Hückel theory', 'pi electrons', 'bond order', 'aromaticity', 'conjugated polyene'],
  outline: [
    'Hückel matrix and its eigenvalues',
    'Polyenes and annulenes; figure: π levels of rings',
    'Charges, bond orders; aromatic and antiaromatic rings',
  ],
})
