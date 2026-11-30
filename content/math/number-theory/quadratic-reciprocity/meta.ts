import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quadratic Reciprocity',
  summary:
    'Which numbers are squares modulo p: exactly half of the units, singled out by Euler’s criterion; Gauss’s and Eisenstein’s lemmas and the second supplement; the reciprocity law by Eisenstein’s count of lattice points in a rectangle; the Jacobi symbol, computed without factoring, and the Euler test for compositeness; and Fermat’s theorem on sums of two squares.',
  level: 'undergraduate',
  status: 'published',
  order: 5,
  prerequisites: ['math/number-theory/primitive-roots'],
  tags: [
    'quadratic residue',
    'quadratic nonresidue',
    'Legendre symbol',
    'Euler criterion',
    'Gauss lemma',
    'Eisenstein lemma',
    'quadratic reciprocity',
    'supplementary laws',
    'Jacobi symbol',
    'Solovay–Strassen test',
    'sums of two squares',
    'Fermat two-squares theorem',
  ],
  references: [
    { authors: 'K. Ireland, M. Rosen', title: 'A Classical Introduction to Modern Number Theory', note: '2nd ed., Graduate Texts in Mathematics 84, Springer; Chapter 5, Quadratic Reciprocity', year: 1990 },
    { authors: 'C. F. Gauss', title: 'Disquisitiones Arithmeticae', note: 'Leipzig', year: 1801 },
    { authors: 'A.-M. Legendre', title: 'Essai sur la théorie des nombres', note: 'Paris', year: 1798 },
    { authors: 'G. Eisenstein', title: 'Geometrischer Beweis des Fundamentaltheorems für die quadratischen Reste', note: 'Journal für die reine und angewandte Mathematik 28, 246–248', year: 1844 },
    { authors: 'C. G. J. Jacobi', title: 'Über die Kreistheilung und ihre Anwendung auf die Zahlentheorie', note: 'Bericht der Akademie der Wissenschaften zu Berlin, 127–136', year: 1837 },
    { authors: 'R. Solovay, V. Strassen', title: 'A fast Monte-Carlo test for primality', note: 'SIAM Journal on Computing 6(1), 84–85', year: 1977 },
  ],
})
