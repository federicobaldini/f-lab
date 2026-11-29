import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electrical Measurements',
  summary: 'DC resistance and bridges, voltage and current, RMS measurement, impedance and AC bridges, active and reactive power and three-phase methods (Aron).',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/measurements/instrument-characteristics', 'engineering/circuit-theory/three-phase'],
  tags: ['Wheatstone bridge', 'wattmeter', 'Aron insertion', 'AC bridge', 'RMS'],
  outline: [
    'Resistance: voltmeter–ammeter, Wheatstone',
    'Impedance and AC bridges; RMS; multimeters',
    'Wattmeters; three-phase power (Aron, Barbagelata)',
  ],
})
