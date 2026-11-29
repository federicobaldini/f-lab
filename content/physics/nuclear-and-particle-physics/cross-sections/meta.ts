import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cross Sections and Scattering Experiments',
  summary: 'Differential and total cross sections, the optical theorem and diffraction by an absorbing disk.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/quantum-mechanics/scattering'],
  tags: ['cross section', 'optical theorem', 'luminosity', 'diffraction'],
  outline: [
    'Rates, luminosity, cross sections',
    'Kirchhoff diffraction; absorbing disk',
    'Optical theorem',
  ],
})
