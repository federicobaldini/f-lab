import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Catalysis and Surface Kinetics',
  summary: 'Homogeneous and enzyme catalysis, Langmuir adsorption, physisorption and chemisorption, and surface reactions.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/chemical-kinetics/arrhenius-and-transition-state'],
  tags: ['catalysis', 'Langmuir isotherm', 'adsorption', 'chemisorption', 'heterogeneous catalysis'],
  outline: [
    'Homogeneous catalysis; Michaelis–Menten as a mechanism',
    'Langmuir adsorption; physi- and chemisorption',
    'Langmuir–Hinshelwood surface reactions',
  ],
})
