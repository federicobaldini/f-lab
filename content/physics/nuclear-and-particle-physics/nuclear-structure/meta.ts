import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Nuclear Size and Binding Energy',
  summary: 'Nuclear radius, the binding-energy curve and the semi-empirical mass formula.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/nuclear-and-particle-physics/cross-sections'],
  tags: ['nuclear radius', 'binding energy', 'liquid drop model', 'Weizsäcker formula'],
  outline: [
    'Nuclear radius from scattering',
    'Binding-energy curve',
    'Liquid drop: volume, surface, Coulomb, asymmetry, pairing',
  ],
})
