import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Statistical Process Control',
  summary: 'Control charts for variables and attributes, ARL, and process capability.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/statistics/hypothesis-testing'],
  tags: ['control chart', 'statistical process control', 'process capability', 'ARL'],
  outline: [
    'x̄, R, S charts',
    'p, c, u charts',
    'Average run length; process capability indices',
  ],
})
