import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Defects and Mechanical Properties',
  summary: 'Vacancies, dislocations and grain boundaries, and how they control hardness, ductility and anelasticity.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/condensed-matter/crystal-lattices', 'physics/continuum-mechanics/linear-elasticity'],
  tags: ['dislocation', 'crystal defect', 'ductility', 'shape-memory alloy', 'martensite'],
  outline: [
    'Point, line and planar defects',
    'Elastic limit, hardness, ductility',
    'Shape-memory alloys and martensite; anelasticity',
  ],
})
