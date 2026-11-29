import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Control of Microbes, Antibiotics and Resistance',
  summary: 'Sterilisation and disinfection, antibiotic targets and the evolution and spread of resistance.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/microbiology/bacterial-genetics'],
  tags: ['antibiotic', 'antibiotic resistance', 'sterilisation', 'disinfection'],
  outline: [
    'Sterilisation and disinfection kinetics',
    'Antibiotic classes and targets',
    'Resistance mechanisms and spread',
  ],
})
