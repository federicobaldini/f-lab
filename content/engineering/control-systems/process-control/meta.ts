import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Process Control and Industrial Automation',
  summary: 'Control valves and actuators, feedback, feedforward, cascade and selective schemes in plants, P&IDs and PLCs.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/control-systems/pid-and-compensators'],
  tags: ['process control', 'control valve', 'cascade control', 'PLC', 'P&ID'],
  outline: [
    'Control valves and actuators; sizing',
    'Cascade, feedforward and selective control; P&IDs',
    'Pneumatic PID; PLCs and acquisition chains',
  ],
})
