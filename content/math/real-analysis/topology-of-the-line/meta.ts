import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Topology of the Real Line",
  summary:
    "Open, closed, compact and connected subsets of ℝ, the vocabulary that the theorems on continuous functions are stated in.",
  level: 'undergraduate',
  status: 'published',
  order: 4,
  prerequisites: ['math/real-analysis/sequences'],
  tags: ['open set', 'closed set', 'limit point', 'compactness', 'Heine–Borel', 'open cover', 'connectedness', 'Cantor set', 'ternary expansion'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 2', year: 1976 },
    { authors: 'S. Abbott', title: 'Understanding Analysis', note: '2nd ed., Springer UTM, Ch. 3', year: 2015 },
    { authors: 'K. Falconer', title: 'Fractal Geometry: Mathematical Foundations and Applications', note: '3rd ed., Wiley', year: 2014 },
  ],
})
