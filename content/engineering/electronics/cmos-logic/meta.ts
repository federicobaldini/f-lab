import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'CMOS Logic',
  summary: 'The CMOS inverter, figures of merit, static CMOS gates, sizing, and logic families (TTL, ECL).',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/electronics/mosfet', 'engineering/digital-logic/boolean-algebra'],
  tags: ['CMOS inverter', 'logic family', 'noise margin', 'propagation delay', 'TTL'],
  outline: [
    'CMOS inverter: VTC, noise margins, delay, power',
    'Static CMOS gates and sizing',
    'Other logic families: TTL, ECL',
  ],
})
