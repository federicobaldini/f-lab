import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Crisis of Classical Physics',
  summary: 'Photoelectric and Compton effects, atomic spectra, the Bohr–Sommerfeld model, de Broglie waves and electron diffraction.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/waves-and-optics/interference', 'physics/special-relativity/relativistic-dynamics'],
  tags: ['photoelectric effect', 'Compton effect', 'Bohr model', 'de Broglie wavelength', 'wave-particle duality'],
  outline: [
    'Photoelectric and Compton effects',
    'Spectra, Franck–Hertz, Bohr–Sommerfeld; correspondence principle',
    'De Broglie waves; Davisson–Germer; Stern–Gerlach',
  ],
})
