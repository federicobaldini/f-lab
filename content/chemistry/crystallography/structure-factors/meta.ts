import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Structure Factors and the Phase Problem',
  summary: 'Atomic scattering factors, the structure factor as a Fourier transform, systematic absences and the phase problem.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/crystallography/space-groups', 'physics/condensed-matter/x-ray-diffraction', 'math/fourier-analysis/fourier-transform'],
  tags: ['structure factor', 'phase problem', 'systematic absences', 'electron density', 'Ewald sphere'],
  outline: [
    'Laue, Bragg and Ewald constructions',
    'Structure factor; electron density as Fourier series',
    'Systematic absences; the phase problem',
  ],
})
