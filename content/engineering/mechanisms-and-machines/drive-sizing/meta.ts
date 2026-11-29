import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sizing Motors, Reducers and Brakes',
  summary: 'Choosing a geared motor for static and periodic loads: peak and RMS torque, thermal limits, service factor and bearing loads.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['engineering/mechanisms-and-machines/machine-dynamics', 'engineering/mechanisms-and-machines/gear-trains', 'engineering/mechanisms-and-machines/flexible-drives-and-clutches'],
  tags: ['motor selection', 'gear reducer', 'RMS torque', 'service factor'],
  outline: [
    'Motor duty cycles and thermal limits',
    'Reducer selection: service factor, peak torque, loads',
    'Worked cases: trolley, rotary table',
  ],
})
