import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Chordates',
  summary: 'Tunicates, lancelets and vertebrates: the chordate body plan and its origin.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/zoology/invertebrates'],
  tags: ['chordates', 'vertebrates', 'tunicates', 'notochord'],
  outline: [
    'Chordate synapomorphies',
    'Tunicates and cephalochordates',
    'Vertebrate classes overview',
  ],
})
