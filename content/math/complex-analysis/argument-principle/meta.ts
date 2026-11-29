import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Argument Principle and Rouché’s Theorem",
  summary:
    "Counting zeros and poles by winding numbers. Rouché’s theorem, Hurwitz’s theorem and the open mapping theorem follow.",
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['math/complex-analysis/residue-theorem'],
  tags: ['complex analysis'],
  outline: [
    "Argument principle with multiplicities; generalised version with g(z) f′/f",
    "Rouché’s theorem (symmetric form) and applications to locating roots",
    "Hurwitz’s theorem; local mapping theorem; open mapping theorem",
    "Visual: image curve f(γ) winding around 0 while γ sweeps over zeros",
  ],
})
