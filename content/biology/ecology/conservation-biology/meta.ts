import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Conservation Biology',
  summary: 'Measuring biodiversity, threats (habitat loss, overexploitation, climate change), extinction risk and protected areas.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/ecology/communities', 'biology/genetics/population-genetics'],
  tags: ['conservation', 'biodiversity', 'extinction', 'protected area', 'ecosystem services'],
  outline: [
    'Biodiversity and ecosystem services',
    'Threats; mass extinctions; population viability',
    'Protected areas, corridors, rewilding',
  ],
})
