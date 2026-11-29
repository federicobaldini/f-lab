import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Excited States and Their Deactivation',
  summary: 'Jablonski diagram, fluorescence, phosphorescence and non-radiative decay; rate constants, lifetimes and quantum yields.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['chemistry/spectroscopy/electronic-spectroscopy'],
  tags: ['Jablonski diagram', 'fluorescence', 'phosphorescence', 'quantum yield', 'excited-state lifetime'],
  outline: [
    'Jablonski diagram; spin and selection rules',
    'Radiative vs non-radiative decay; kinetics',
    'Lifetimes and quantum yields',
  ],
})
