import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electron Microscopy and Diffraction',
  summary: 'TEM imaging modes, electron diffraction and high-resolution imaging.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['chemistry/crystallography/structure-factors'],
  tags: ['transmission electron microscopy', 'electron diffraction', 'HRTEM'],
  outline: [
    'Bright and dark field',
    'Electron diffraction',
    'High-resolution imaging',
  ],
})
