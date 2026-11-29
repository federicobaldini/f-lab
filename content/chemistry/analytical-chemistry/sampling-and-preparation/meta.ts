import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sampling and Sample Preparation',
  summary: 'Sampling water, air and soil, digestion, and solid–liquid and liquid–liquid extraction.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/analytical-chemistry/analytical-process', 'chemistry/general-chemistry/chemical-equilibrium'],
  tags: ['sampling', 'sample preparation', 'extraction', 'digestion', 'partition coefficient'],
  outline: [
    'Representative sampling; preservation',
    'Wet and microwave digestion',
    'Extraction: Soxhlet, ASE, supercritical; partition and pH',
  ],
})
