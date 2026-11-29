import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Moist Air and Air Conditioning',
  summary: 'Psychrometric properties, the psychrometric chart and air-conditioning processes.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/applied-thermodynamics/properties-of-fluids'],
  tags: ['psychrometrics', 'relative humidity', 'air conditioning', 'psychrometric chart'],
  outline: [
    'Humidity measures',
    'Psychrometric chart',
    'Heating, cooling, dehumidification, mixing',
  ],
})
