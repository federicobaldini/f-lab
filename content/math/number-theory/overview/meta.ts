import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Number Theory: An Overview',
  summary:
    'The primes seen up close and from far away: an irregular staircase that becomes the smooth curve Li(x). The history from Euclid to RSA and Wiles, the main ideas from unique factorisation to the prime number theorem, and a map of the modules.',
  level: 'introductory',
  status: 'published',
  order: 0,
  prerequisites: [],
  tags: ['number theory', 'history of number theory', 'prime', 'prime-counting function', 'prime number theorem', 'twin primes', 'congruence'],
  references: [
    { authors: 'A. Weil', title: 'Number Theory: An Approach Through History from Hammurapi to Legendre', note: 'Birkhäuser', year: 1984 },
    { authors: 'G. H. Hardy', title: 'A Mathematician’s Apology', note: 'Cambridge University Press', year: 1940 },
    { authors: 'R. L. Rivest, A. Shamir, L. Adleman', title: 'A method for obtaining digital signatures and public-key cryptosystems', note: 'Communications of the ACM 21(2), 120–126', year: 1978 },
    { authors: 'A. Wiles', title: 'Modular elliptic curves and Fermat’s Last Theorem', note: 'Annals of Mathematics 141, 443–551', year: 1995 },
  ],
})
