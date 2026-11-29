import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Control-Volume Energy and Entropy Balances',
  summary: 'First and second law for open systems, enthalpy flows, entropy generation and exergy.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/thermodynamics/entropy'],
  tags: ['control volume', 'open system', 'exergy', 'entropy generation'],
  outline: [
    'Mass and energy balances for flows',
    'Entropy balance and generation',
    'Exergy and second-law efficiency',
  ],
})
