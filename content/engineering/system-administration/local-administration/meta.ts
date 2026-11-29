import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Local System Administration',
  summary: 'Users, permissions and ACLs, processes and resources, scheduling and logging on GNU/Linux.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/operating-systems/shell', 'engineering/operating-systems/file-systems'],
  tags: ['Linux', 'permissions', 'users', 'logging', 'cron'],
  outline: [
    'Users, groups, Unix permissions and ACLs',
    'Process and resource tools',
    'Scheduling (cron) and logging; local vulnerabilities',
  ],
})
