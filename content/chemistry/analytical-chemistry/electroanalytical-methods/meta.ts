import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electroanalytical Methods',
  summary: 'Potentiometry and ion-selective electrodes, conductometry, and voltammetry.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['chemistry/analytical-chemistry/titrations', 'chemistry/general-chemistry/electrochemistry'],
  tags: ['potentiometry', 'ion-selective electrode', 'pH electrode', 'conductometry', 'voltammetry'],
  outline: [
    'Glass and membrane electrodes; pH',
    'Conductometry and conductometric titrations',
    'Voltammetry and polarography basics',
  ],
})
