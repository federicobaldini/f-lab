import { defineModule } from '@/registry/types'

export default defineModule({
  title: "The Residue Theorem and Real Integrals",
  summary:
    "The integral over a cycle equals 2πi times the sum of winding number × residue. Applied to real integrals, Fourier transforms and series.",
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['math/complex-analysis/laurent-series-and-singularities'],
  tags: ['complex analysis'],
  outline: [
    "Residues and how to compute them (poles of order m, quotients g/h)",
    "Residue theorem for cycles (homology version)",
    "Real integrals: rational functions, trigonometric integrals, Jordan’s lemma, indented contours, keyhole contours and branch cuts",
    "Summation of series by residues: Σ 1/n² via π cot πz",
    "Visual: contour deformations and the vanishing of arcs",
  ],
})
