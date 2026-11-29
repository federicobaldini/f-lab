import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sorting Algorithms',
  summary: 'Naive, bubble, insertion, merge and quick sort, their costs, and the n log n lower bound for comparison sorting.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/algorithms-and-data-structures/complexity'],
  tags: ['sorting', 'merge sort', 'quicksort', 'insertion sort', 'lower bound'],
  outline: [
    'Quadratic sorts: naive, bubble, insertion',
    'Merge sort and quicksort; average and worst cases',
    'Comparison lower bound; figure: animated sorts side by side',
  ],
})
