import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'HTTP and URIs',
  summary: 'The original Web model, URIs, the HTTP request–response cycle, methods, status codes and caching.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/computer-networks/transport-layer'],
  tags: ['HTTP', 'URI', 'web', 'status code', 'caching'],
  outline: [
    'The static Web model; URIs',
    'HTTP methods, headers, status codes',
    'Caching and statelessness',
  ],
})
