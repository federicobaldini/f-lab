import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Alcohols, Ethers, Thiols and Amines',
  summary: 'Acidity and basicity, conversion of alcohols, oxidation, ether and epoxide chemistry, and amine nucleophilicity.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['chemistry/organic-chemistry/substitution-and-elimination'],
  tags: ['alcohol', 'ether', 'epoxide', 'amine', 'thiol'],
  outline: [
    'Alcohols: activation, dehydration, oxidation',
    'Williamson synthesis; epoxide opening',
    'Amines: basicity, alkylation, Hofmann elimination',
  ],
})
