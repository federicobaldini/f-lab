import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Induction Machines',
  summary: 'Slip, equivalent circuit, torque–speed characteristic, starting and speed control including V/f; single-phase motors.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/electrical-machines/rotating-fields'],
  tags: ['induction motor', 'slip', 'torque-speed curve', 'squirrel cage', 'V/f control'],
  outline: [
    'Slip and the equivalent circuit',
    'Torque–speed curve; figure: characteristic vs rotor resistance',
    'Starting; V/f control; single-phase motors',
  ],
})
