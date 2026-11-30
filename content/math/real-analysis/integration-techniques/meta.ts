import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Techniques of Integration',
  summary:
    'Integration by parts, change of variables and partial fractions with exact hypotheses, as the product and chain rules read backwards; the Wallis product; and Liouville’s proof that e^{−x²} has no elementary primitive.',
  level: 'undergraduate',
  status: 'published',
  order: 13,
  prerequisites: ['math/real-analysis/riemann-integral', 'math/real-analysis/elementary-functions'],
  tags: ['primitive', 'antiderivative', 'integration by parts', 'change of variables', 'substitution', 'partial fractions', 'cover-up rule', 'reduction formula', 'Wallis product', 'half-angle substitution', 'elementary function', 'Liouville criterion', 'error function', 'logarithmic integral', 'Risch algorithm'],
  references: [
    { authors: 'J. Wallis', title: 'Arithmetica Infinitorum', note: 'Oxford', year: 1656 },
    { authors: 'M. Rosenlicht', title: 'Integration in finite terms', note: 'American Mathematical Monthly 79(9), 963–972', year: 1972 },
    { authors: 'R. H. Risch', title: 'The problem of integration in finite terms', note: 'Transactions of the American Mathematical Society 139, 167–189', year: 1969 },
    { authors: 'B. Conrad', title: 'Impossibility theorems for elementary integration', note: 'expository notes, https://math.stanford.edu/~conrad/papers/elemint.pdf' },
  ],
})
