import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Geomagnetic Field',
  summary: 'The dipole field, magnetosphere, secular variation and the origin of the field.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/electromagnetism/magnetic-materials'],
  tags: ['geomagnetic field', 'magnetosphere', 'geodynamo', 'secular variation'],
  outline: [
    'Elements of the field; dipole approximation',
    'Magnetosphere and time variations',
    'Geodynamo (qualitative); palaeomagnetism',
  ],
})
