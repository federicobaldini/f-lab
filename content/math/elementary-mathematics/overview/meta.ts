import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Elementary Mathematics: An Overview',
  summary:
    'Why the rules of arithmetic and algebra are not conventions to memorise but consequences of a handful of properties of addition and multiplication, and a map of the modules.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['arithmetic', 'algebra', 'elementary mathematics'],
  outline: [
    'Central question: why do the rules of algebra work, and why are some “rules” (like (a+b)² = a² + b²) false?',
    'History: from Babylonian tablets and Diophantus to al-Khwārizmī, symbolic algebra and Viète',
    'Main ideas without proofs: number systems, expressions, equations, inequalities, functions',
    'Map of the subject',
  ],
})
