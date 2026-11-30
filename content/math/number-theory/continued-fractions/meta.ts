import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Continued Fractions',
  summary:
    'The Euclidean algorithm run on a real number: convergents and their determinant identity, the error formula, Dirichlet’s theorem and best approximation by convergents; Klein’s picture of the convergents as corners of lattice-point hulls; the Euler–Lagrange theorem that periodic expansions are exactly the quadratic irrationals; and Pell’s equation solved from the period of √d.',
  level: 'undergraduate',
  status: 'published',
  order: 7,
  prerequisites: ['math/number-theory/divisibility-and-primes', 'math/real-analysis/sequences'],
  tags: [
    'continued fraction',
    'partial quotients',
    'convergents',
    'determinant identity',
    'best approximation',
    'Dirichlet approximation theorem',
    'Diophantine approximation',
    'Hurwitz theorem',
    'Klein sails',
    'quadratic irrational',
    'periodic continued fraction',
    'Lagrange theorem',
    'Pell equation',
    'fundamental solution',
    'golden ratio',
  ],
  references: [
    { authors: 'G. H. Hardy, E. M. Wright', title: 'An Introduction to the Theory of Numbers', note: '6th ed., revised by D. R. Heath-Brown and J. H. Silverman, Oxford University Press; chapters on continued fractions and on approximation of irrationals by rationals', year: 2008 },
    { authors: 'A. Ya. Khinchin', title: 'Continued Fractions', note: 'Dover reprint of the 1964 University of Chicago Press translation', year: 1997 },
    { authors: 'A. Hurwitz', title: 'Ueber die angenäherte Darstellung der Irrationalzahlen durch rationale Brüche', note: 'Mathematische Annalen 39, 279–284, doi:10.1007/BF01206656', year: 1891 },
    { authors: 'F. Klein', title: 'Ueber eine geometrische Auffassung der gewöhnlichen Kettenbruchentwicklung', note: 'Nachrichten der Gesellschaft der Wissenschaften zu Göttingen; reprinted in Gesammelte mathematische Abhandlungen, vol. 2', year: 1895 },
  ],
})
