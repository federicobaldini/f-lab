import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Periodic Table and Periodic Trends',
  summary: 'The table as a map of electron shells; ionisation energy, electron affinity, electronegativity and atomic radii.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/general-chemistry/electronic-structure'],
  tags: ['periodic table', 'ionisation energy', 'electronegativity', 'electron affinity', 'atomic radius'],
  outline: [
    'Structure of the table from orbital filling',
    'Trends: radius, ionisation energy, electron affinity, electronegativity',
  ],
})
