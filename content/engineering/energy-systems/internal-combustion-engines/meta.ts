import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Internal Combustion Engines',
  summary: 'Otto, Diesel and dual cycles, real cycles, performance, combustion and knock, injection, emissions and supercharging.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/energy-systems/combustion', 'engineering/energy-systems/compressors'],
  tags: ['internal combustion engine', 'Otto cycle', 'Diesel cycle', 'knock', 'turbocharging'],
  outline: [
    'Ideal and real cycles; mean effective pressure',
    'Performance maps; load control',
    'Combustion and knock; injection; emissions; supercharging',
  ],
})
