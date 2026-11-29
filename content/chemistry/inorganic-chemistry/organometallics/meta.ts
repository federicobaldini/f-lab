import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Organometallic Chemistry',
  summary: 'The 18-electron rule, metal–carbon bonding and back-donation, and the main classes of organometallic compounds and their catalytic uses.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['chemistry/inorganic-chemistry/crystal-field-theory'],
  tags: ['organometallic', '18-electron rule', 'back-donation', 'catalysis'],
  outline: [
    'Electron counting; 18-electron rule',
    'σ donation and π back-donation; carbonyls',
    'Main classes and catalytic cycles',
  ],
})
