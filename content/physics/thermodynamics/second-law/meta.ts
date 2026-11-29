import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Second Law and Heat Engines',
  summary: 'Kelvin–Planck and Clausius statements, Carnot’s theorem, efficiency and absolute temperature, and real cycles.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/thermodynamics/first-law'],
  tags: ['second law', 'Carnot cycle', 'heat engine', 'refrigerator', 'efficiency'],
  outline: [
    'Heat engines and refrigerators; Kelvin–Planck and Clausius statements',
    'Carnot cycle and theorem; thermodynamic temperature',
    'Real cycles: Stirling, Otto, Diesel',
  ],
})
