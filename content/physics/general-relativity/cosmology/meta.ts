import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Friedmann Cosmology',
  summary: 'The cosmological principle, the FLRW metric, Friedmann’s equations and Hubble’s law.',
  level: 'graduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/general-relativity/einstein-equations'],
  tags: ['cosmology', 'FLRW metric', 'Friedmann equations', 'Hubble law'],
  outline: [
    'Homogeneity and isotropy; FLRW metric',
    'Friedmann equations; matter, radiation, Λ',
    'Hubble’s law; redshift and distances',
  ],
})
