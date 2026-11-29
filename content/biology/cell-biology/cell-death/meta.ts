import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cell Death and Autophagy',
  summary: 'Apoptosis (extrinsic and intrinsic pathways, caspases, Bcl-2), necrosis and autophagy.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['biology/cell-biology/cell-cycle'],
  tags: ['apoptosis', 'caspase', 'necrosis', 'autophagy', 'Bcl-2'],
  outline: [
    'Apoptosis: extrinsic and intrinsic pathways',
    'Necrosis vs apoptosis',
    'Autophagy',
  ],
})
