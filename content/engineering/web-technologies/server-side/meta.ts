import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Server-Side Programming and State',
  summary: 'Sessions and conversational state, servlets and server pages.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/web-technologies/http-and-uri', 'engineering/programming/object-oriented-programming'],
  tags: ['servlet', 'session', 'cookie', 'server-side programming'],
  outline: [
    'State and sessions; cookies',
    'Servlets and JSP',
    'Request dispatching',
  ],
})
