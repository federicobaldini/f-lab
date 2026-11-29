import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Epithelia and Glands',
  summary: 'Classification of epithelia, secretion modes, exocrine and endocrine glands.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['biology/cell-biology/membranes-and-transport'],
  tags: ['epithelium', 'gland', 'secretion', 'endocrine gland'],
  outline: [
    'Covering epithelia',
    'Secretory epithelia; holocrine, apocrine, merocrine',
    'Endocrine glands overview',
  ],
})
