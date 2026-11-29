import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Techniques of Integration',
  summary: 'Integration by parts, substitution and partial fractions, with exact hypotheses, as consequences of the fundamental theorem of calculus.',
  level: 'undergraduate',
  status: 'planned',
  order: 13,
  prerequisites: ['math/real-analysis/riemann-integral'],
  tags: ['integration by parts', 'substitution', 'partial fractions', 'primitive'],
  outline: [
    'Integration by parts and change of variables, with hypotheses',
    'Partial fractions for rational functions, real and complex roots of any multiplicity',
    'Integrals that have no elementary primitive',
  ],
})
