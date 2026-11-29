import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Extensions of Mendelian Analysis',
  summary: 'Incomplete dominance, codominance, multiple alleles, lethal alleles, epistasis, penetrance and expressivity.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/genetics/mendelian-inheritance'],
  tags: ['epistasis', 'codominance', 'penetrance', 'multiple alleles', 'pleiotropy'],
  outline: [
    'Dominance relations; ABO',
    'Epistasis and modified ratios',
    'Penetrance, expressivity, maternal effect',
  ],
})
