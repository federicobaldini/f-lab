import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Synthesis of Solids',
  summary: 'Crystallisation from melts and solutions, glasses, solvothermal and sol–gel routes, CVD and chemical vapour transport, and ceramic processing.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/materials-chemistry/defects-and-diffusion'],
  tags: ['sol-gel', 'chemical vapour deposition', 'solvothermal synthesis', 'glass', 'ceramics'],
  outline: [
    'Melt routes; glasses; TTT diagrams',
    'Solution routes: solvothermal, sol–gel',
    'Gas-phase routes: CVD, CVT; solid-state reactions; ceramics',
  ],
})
