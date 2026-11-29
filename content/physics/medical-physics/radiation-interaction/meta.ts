import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radiation–Matter Interaction and Dosimetry',
  summary: 'Photon and charged-particle interactions, dose quantities, biological effects and dose–effect curves.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/nuclear-and-particle-physics/radioactivity'],
  tags: ['dosimetry', 'absorbed dose', 'photoelectric absorption', 'biological effects'],
  outline: [
    'Photon and charged-particle interactions',
    'Dose quantities and their units',
    'Biological effects; dose–effect curves',
  ],
})
