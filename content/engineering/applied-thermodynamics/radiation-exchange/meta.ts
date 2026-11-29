import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radiative Heat Exchange',
  summary: 'Black and grey bodies, view factors and radiative exchange networks.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/applied-thermodynamics/conduction', 'physics/statistical-mechanics/blackbody-and-phonons'],
  tags: ['thermal radiation', 'view factor', 'grey body', 'emissivity'],
  outline: [
    'Blackbody laws; emissivity',
    'View factors',
    'Radiation networks between grey surfaces',
  ],
})
