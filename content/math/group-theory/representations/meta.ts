import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Representations and Characters',
  summary: 'Matrix representations, reducibility, irreducible representations, the great orthogonality theorem and character tables.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/group-theory/point-groups', 'math/linear-algebra/eigenvalues'],
  tags: ['representation', 'character table', 'irreducible representation', 'orthogonality theorem'],
  outline: [
    'Representations on vectors and functions',
    'Reducible and irreducible; Schur’s lemma',
    'Characters, orthogonality, decomposition; reading character tables',
  ],
})
