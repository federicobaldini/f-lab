import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pharmacokinetics',
  summary: 'Absorption, distribution, metabolism and elimination, half-life and clearance, and one- and two-compartment models.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/differential-equations/linear-systems'],
  tags: ['pharmacokinetics', 'half-life', 'clearance', 'compartment model', 'bioavailability'],
  outline: [
    'ADME; phase I–III metabolism',
    'One-compartment model: half-life, clearance, volume of distribution',
    'Repeated dosing and steady state; figure: plasma concentration over doses',
  ],
})
