import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Exponentials and Logarithms',
  summary:
    'Exponential functions and logarithms as their inverses: the laws of logarithms, change of base, and exponential and logarithmic equations and inequalities.',
  level: 'introductory',
  status: 'planned',
  order: 13,
  prerequisites: ['math/elementary-mathematics/powers-and-roots', 'math/elementary-mathematics/functions-and-graphs'],
  tags: ['exponential function', 'logarithm', 'change of base', 'exponential equation'],
  outline: [
    'aˣ for real x as an extension of rational powers (rigour deferred to real analysis)',
    'Growth and decay; doubling time',
    'Logarithm as the inverse; laws of logarithms; change of base',
    'Exponential and logarithmic equations and inequalities; monotonicity and the direction of the inequality',
    'Log scales: decibels, pH, Richter (examples)',
  ],
})
