import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fractions and Rational Numbers',
  summary:
    'What a fraction is, why equivalent fractions name the same number, how the four operations on fractions follow from the integer laws, and how decimals, percentages and proportions fit in.',
  level: 'introductory',
  status: 'planned',
  order: 2,
  prerequisites: ['math/elementary-mathematics/numbers-and-operations'],
  tags: ['fraction', 'rational number', 'decimal', 'percentage', 'proportion'],
  outline: [
    'Fractions as equivalence classes; simplification and common denominators',
    'Sum, product and quotient of fractions derived, not postulated',
    'Decimal expansions: terminating, periodic, and why periodic means rational',
    'Percentages, ratios and the rule of three',
    'Density of ℚ on the line; √2 is not rational (preview of ℝ)',
  ],
})
