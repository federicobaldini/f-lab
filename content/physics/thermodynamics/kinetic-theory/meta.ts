import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Kinetic Theory of Gases',
  summary: 'Pressure and temperature from molecular motion, equipartition, the Maxwell speed distribution and the mean free path.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['physics/thermodynamics/first-law', 'math/probability/random-variables'],
  tags: ['kinetic theory', 'Maxwell distribution', 'equipartition', 'mean free path'],
  outline: [
    'Pressure from molecular collisions; microscopic temperature',
    'Equipartition; heat capacities of gases and solids',
    'Maxwell speed distribution; mean free path; effusion and diffusion',
  ],
})
