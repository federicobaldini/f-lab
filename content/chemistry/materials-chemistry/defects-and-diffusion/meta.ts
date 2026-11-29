import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Defects and Diffusion in Solids',
  summary: 'Point defects and their thermodynamics, diffusion mechanisms and Fick’s laws, and multicomponent phase diagrams.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['chemistry/inorganic-chemistry/inorganic-solids', 'chemistry/physical-chemistry/solution-thermodynamics'],
  tags: ['point defect', 'diffusion', 'Fick laws', 'ternary phase diagram'],
  outline: [
    'Schottky and Frenkel defects',
    'Diffusion mechanisms; Fick’s laws',
    'Two- and three-component phase diagrams',
  ],
})
