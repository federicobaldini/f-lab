import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Absolute Value and Radical Equations',
  summary:
    'Equations and inequalities with absolute values and with square roots: splitting into cases, squaring both sides safely, and checking for extraneous solutions.',
  level: 'introductory',
  status: 'planned',
  order: 11,
  prerequisites: ['math/elementary-mathematics/polynomial-and-rational-inequalities'],
  tags: ['absolute value', 'radical equation', 'irrational equation', 'extraneous solution'],
  outline: [
    'Absolute value as distance; |x − a| < r as an interval',
    'Equations and inequalities with absolute values by cases',
    'Radical equations: domain, squaring, extraneous roots',
    'Radical inequalities: the standard case analysis',
  ],
})
