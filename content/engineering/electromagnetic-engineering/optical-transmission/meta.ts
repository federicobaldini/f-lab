import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Optical Fibres and Optical Wireless',
  summary: 'Ray and mode pictures of fibres, attenuation and dispersion, fibre systems and FTTH, radio over fibre and visible-light communication.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/electromagnetic-engineering/guided-waves', 'physics/waves-and-optics/geometrical-optics'],
  tags: ['optical fibre', 'FTTH', 'visible light communication', 'fibre dispersion'],
  outline: [
    'Numerical aperture; modes; attenuation and dispersion',
    'Fibre links; FTTH; radio over fibre',
    'Infrared and visible-light wireless',
  ],
})
