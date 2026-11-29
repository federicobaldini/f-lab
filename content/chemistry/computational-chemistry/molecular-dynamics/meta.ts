import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Molecular Dynamics',
  summary: 'Integrating Newton’s equations (Verlet), time steps, ensembles and thermostats, and analysing trajectories.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/computational-chemistry/molecular-mechanics', 'physics/statistical-mechanics/canonical-ensemble', 'math/numerical-analysis/numerical-odes'],
  tags: ['molecular dynamics', 'Verlet algorithm', 'thermostat', 'radial distribution function'],
  outline: [
    'Verlet integration; energy conservation',
    'NVE, NVT, NPT; thermostats',
    'Analysis: RDF, diffusion; figure: Lennard-Jones liquid',
  ],
})
