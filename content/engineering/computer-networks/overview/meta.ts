import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Computer Networks: An Overview',
  summary: 'How data crosses the world in packets, layer by layer, and how distributed applications are built on top.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['computer networks', 'TCP/IP', 'distributed systems', 'Internet'],
  outline: [
    'Central question: reliable communication over unreliable networks',
    'History: from ARPANET to the Internet protocol suite',
    'Map of the subject',
  ],
})
