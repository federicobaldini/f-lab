import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sound',
  summary: 'Sound waves in gases, intensity and decibels, plane, spherical and cylindrical waves, pipes and the Doppler effect.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/waves-and-optics/wave-equation', 'physics/thermodynamics/first-law'],
  tags: ['sound', 'decibel', 'Doppler effect', 'speed of sound'],
  outline: [
    'Speed of sound; intensity and decibels',
    'Waves in 3D: plane, spherical, cylindrical; gas columns',
    'Acoustic Doppler effect',
  ],
})
