import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Force, Torque, Power and Temperature',
  summary: 'Load cells, torque meters, mechanical power, thermocouples and resistance thermometers.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/measurements/motion-and-strain-sensors'],
  tags: ['load cell', 'torque meter', 'thermocouple', 'RTD'],
  outline: [
    'Load cells and torque meters',
    'Mechanical power',
    'Thermocouples, RTDs, thermistors',
  ],
})
