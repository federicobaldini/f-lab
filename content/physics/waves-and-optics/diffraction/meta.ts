import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Diffraction',
  summary: 'The Huygens–Fresnel principle, Fraunhofer diffraction by slits and circular apertures, resolving power and gratings.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/waves-and-optics/interference', 'math/fourier-analysis/fourier-transform'],
  tags: ['diffraction', 'Huygens-Fresnel', 'Fraunhofer', 'diffraction grating', 'resolving power'],
  outline: [
    'Huygens–Fresnel; Fraunhofer and Fresnel regimes',
    'Single slit and circular aperture; Rayleigh criterion',
    'Gratings and spectroscopy',
  ],
})
