import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electrical Materials and Insulation Ageing',
  summary: 'Conducting, insulating and ferromagnetic materials for electrical engineering, and the ageing of insulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/electromagnetism/dielectrics', 'physics/electromagnetism/magnetic-materials'],
  tags: ['insulating material', 'dielectric breakdown', 'insulation ageing', 'ferromagnetic material'],
  outline: [
    'Conductors and superconductors',
    'Insulators; breakdown; partial discharges',
    'Ageing and life models; magnetic materials',
  ],
})
