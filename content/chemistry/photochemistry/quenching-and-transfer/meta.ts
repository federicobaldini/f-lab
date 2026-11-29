import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quenching, Energy Transfer and Electron Transfer',
  summary: 'Stern–Volmer kinetics, static and dynamic quenching, excimers, Förster and Dexter energy transfer and photoinduced electron transfer.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/photochemistry/excited-states', 'chemistry/chemical-kinetics/reaction-mechanisms-kinetics'],
  tags: ['Stern-Volmer', 'FRET', 'energy transfer', 'photoinduced electron transfer', 'excimer'],
  outline: [
    'Stern–Volmer; static vs dynamic quenching',
    'Förster and Dexter energy transfer; figure: FRET efficiency vs distance',
    'Photoinduced electron transfer; excimers and exciplexes',
  ],
})
