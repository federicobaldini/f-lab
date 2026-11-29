import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Water Chemistry and Contaminants',
  summary: 'Carbonate equilibria, redox in natural waters, and contaminants such as metals, PFAS and microplastics.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/analytical-chemistry/ionic-equilibria'],
  tags: ['water chemistry', 'carbonate system', 'PFAS', 'microplastics', 'heavy metals'],
  outline: [
    'Carbonate system and alkalinity',
    'Redox and speciation',
    'Emerging contaminants: PFAS, microplastics',
  ],
})
