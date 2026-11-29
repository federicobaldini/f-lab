import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Client-Side Programming',
  summary: 'JavaScript, the DOM in the browser and asynchronous requests (Ajax).',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/web-technologies/html-and-css'],
  tags: ['JavaScript', 'Ajax', 'DOM', 'event loop'],
  outline: [
    'JavaScript essentials',
    'DOM manipulation and events',
    'Asynchronous requests (Ajax)',
  ],
})
