import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Optical Instruments',
  summary: 'The eye, magnifiers, microscopes and telescopes, and adaptive and non-imaging optics.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['physics/waves-and-optics/geometrical-optics', 'physics/waves-and-optics/diffraction'],
  tags: ['optical instrument', 'telescope', 'microscope', 'adaptive optics', 'eye'],
  outline: [
    'The human eye; magnifier',
    'Microscope and telescope',
    'Adaptive and non-imaging optics; Fourier optics outlook',
  ],
})
