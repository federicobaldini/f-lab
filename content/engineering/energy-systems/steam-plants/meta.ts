import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Steam Power Plants',
  summary: 'Rankine and Hirn cycles with reheat and regeneration, steam generators and condensers.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/applied-thermodynamics/power-and-refrigeration-cycles', 'engineering/applied-thermodynamics/heat-exchangers'],
  tags: ['steam power plant', 'steam generator', 'regeneration', 'condenser'],
  outline: [
    'Regeneration and deaerator',
    'Steam generators: losses, circulation, boiling',
    'Condensers',
  ],
})
