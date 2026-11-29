import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Residue Theorem and Real Integrals',
  summary:
    'The integral over a cycle equals 2πi times the sum of winding number × residue. Applied to real integrals (rational, Fourier, trigonometric, indented and keyhole contours) and to sums of series via π cot πz.',
  level: 'undergraduate',
  status: 'published',
  order: 8,
  prerequisites: ['math/complex-analysis/laurent-series-and-singularities'],
  tags: ['residue', 'residue theorem', 'real integrals', 'Jordan’s lemma', 'Fourier integral', 'indented contour', 'keyhole contour', 'branch cut', 'Dirichlet integral', 'Basel problem', 'cotangent', 'reflection formula'],
  references: [
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. V §2', year: 1978 },
    { authors: 'L. V. Ahlfors', title: 'Complex Analysis', note: '3rd ed., McGraw-Hill, Ch. 4', year: 1979 },
  ],
})
