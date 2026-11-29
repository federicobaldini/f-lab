import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Titrimetric Analysis',
  summary: 'Acid–base, precipitation, complexometric (EDTA) and redox titrations, titration curves and end-point detection.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['chemistry/analytical-chemistry/ionic-equilibria'],
  tags: ['titration', 'EDTA', 'end point', 'titration curve', 'argentometry'],
  outline: [
    'Primary standards; acid–base titration curves',
    'Precipitation (Mohr, Volhard, Fajans) and complexometric titrations',
    'Redox titrations; iodometry',
  ],
})
