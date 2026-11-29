import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Infectious Diseases and Vaccination',
  summary: 'Transmission, surveillance, epidemic models and vaccination schedules; molecular tools for outbreak investigation.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/public-health/epidemiology', 'biology/immunology-and-pathology/adaptive-immunity'],
  tags: ['vaccination', 'herd immunity', 'SIR model', 'outbreak', 'surveillance'],
  outline: [
    'Transmission chains; SIR model; R₀ and herd immunity',
    'Vaccines and schedules',
    'Molecular typing in outbreak investigation',
  ],
})
