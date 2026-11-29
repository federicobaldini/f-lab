import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dispersion and Group Velocity',
  summary: 'Dispersion relations, wave packets and the distinction between phase and group velocity.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/waves-and-optics/standing-waves', 'math/fourier-analysis/fourier-transform'],
  tags: ['dispersion', 'group velocity', 'wave packet', 'dispersion relation'],
  outline: [
    'Dispersion relations',
    'Wave packets; group velocity',
    'Figure: a packet whose crests move faster than its envelope',
  ],
})
