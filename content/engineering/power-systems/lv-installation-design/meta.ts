import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Low-Voltage Installation Design',
  summary: 'Cable sizing by thermal limits and voltage drop, coordination with overcurrent protection, substations, UPS and standby generators.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/power-systems/protection-and-switchgear', 'engineering/power-systems/earthing-and-safety'],
  tags: ['cable sizing', 'voltage drop', 'Joule integral', 'substation'],
  outline: [
    'Cable thermal regime; Joule integral',
    'Voltage drop; conductor–protection coordination',
    'Secondary substations; UPS and standby sets',
  ],
})
