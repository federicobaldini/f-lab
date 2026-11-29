import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Water Relations and Transport',
  summary: 'Water potential, stomata, transpiration and the cohesion–tension theory of xylem transport; phloem transport.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/plant-biology/plant-anatomy', 'physics/thermodynamics/thermodynamic-potentials'],
  tags: ['water potential', 'transpiration', 'cohesion-tension', 'stomata', 'phloem'],
  outline: [
    'Water potential; proton pumps and membrane transport',
    'Soil–plant–atmosphere continuum; cohesion–tension',
    'Stomata; phloem and source–sink transport',
  ],
})
