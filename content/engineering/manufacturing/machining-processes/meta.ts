import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Machining Processes and Machine Tools',
  summary: 'Turning, drilling, milling, broaching, grinding and gear cutting; workholding.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/manufacturing/cutting-tools'],
  tags: ['turning', 'milling', 'drilling', 'grinding', 'machine tool'],
  outline: [
    'Turning and drilling',
    'Milling, broaching, grinding',
    'Gear cutting; workholding',
  ],
})
