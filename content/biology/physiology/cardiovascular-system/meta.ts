import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Cardiovascular System',
  summary: 'The heart as a pump, the cardiac cycle, blood pressure, flow and resistance, and its regulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['biology/physiology/muscle-physiology', 'physics/continuum-mechanics/navier-stokes'],
  tags: ['heart', 'cardiac cycle', 'blood pressure', 'circulation', 'cardiac output'],
  outline: [
    'Cardiac electrophysiology and the cycle',
    'Haemodynamics: pressure, flow, resistance',
    'Regulation of blood pressure',
  ],
})
