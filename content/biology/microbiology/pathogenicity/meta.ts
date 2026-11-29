import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pathogenicity and Infection',
  summary: 'Virulence factors, toxins and the course of infection.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/microbiology/bacterial-genetics'],
  tags: ['pathogen', 'virulence factor', 'toxin', 'infection'],
  outline: [
    'Adhesion, invasion, toxins',
    'Host–pathogen interaction',
  ],
})
