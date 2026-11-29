import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Numerical Weather Prediction',
  summary: 'Nowcasting, numerical models, data assimilation and ensemble forecasts.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/atmospheric-physics/fronts-and-cyclones'],
  tags: ['numerical weather prediction', 'data assimilation', 'ensemble forecast', 'nowcasting'],
  outline: [
    'Finite-difference models',
    'Data assimilation',
    'Ensemble forecasts and predictability',
  ],
})
