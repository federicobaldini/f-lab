import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Reproductive Physiology',
  summary: 'Hormonal control of reproduction, gametogenesis and pregnancy.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['biology/physiology/endocrine-system'],
  tags: ['reproduction', 'menstrual cycle', 'gametogenesis'],
  outline: [
    'Male and female reproductive axes',
    'Cycle, fertilisation, pregnancy',
  ],
})
