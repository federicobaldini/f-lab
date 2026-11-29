import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Maxwell’s Equations',
  summary: 'Displacement current, Maxwell’s equations in integral and differential form, the wave equation and Poynting’s theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 12,
  prerequisites: ['physics/electromagnetism/induction', 'physics/electromagnetism/dielectrics', 'physics/electromagnetism/magnetic-materials'],
  tags: ['Maxwell equations', 'displacement current', 'Poynting theorem', 'electromagnetic wave'],
  outline: [
    'Displacement current; Ampère–Maxwell law',
    'Maxwell’s equations in vacuum and in matter',
    'Wave equation; Poynting’s theorem and field energy',
  ],
})
