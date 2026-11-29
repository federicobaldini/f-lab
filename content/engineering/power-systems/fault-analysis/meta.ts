import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Short Circuits and Faults',
  summary: 'Symmetrical and unsymmetrical faults, short-circuit currents and their electrodynamic effects; the electric arc.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/power-systems/per-unit-and-components'],
  tags: ['short circuit', 'fault analysis', 'electric arc', 'fault current'],
  outline: [
    'Three-phase fault; transients',
    'Single-line-to-ground and other unsymmetrical faults',
    'Electrodynamic forces; arc theory',
  ],
})
