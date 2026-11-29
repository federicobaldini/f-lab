import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Differential Forms and Conservative Fields',
  summary: 'Exact and closed forms, potentials, and why closed implies exact only on simply connected domains.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['math/multivariable-calculus/curves-and-line-integrals'],
  tags: ['differential form', 'conservative field', 'potential', 'Poincaré lemma', 'irrotational'],
  outline: [
    'Exact forms and conservative fields; path independence',
    'Closed forms; Poincaré lemma on star-shaped domains',
    'Counterexample: dθ on the punctured plane',
    'Central vector fields are conservative',
  ],
})
