import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Flow in Pipes',
  summary: 'Laminar and turbulent pipe flow, friction factor and the Moody diagram, minor losses.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/fluid-mechanics/dimensional-analysis', 'physics/continuum-mechanics/navier-stokes'],
  tags: ['pipe flow', 'Moody diagram', 'friction factor', 'Darcy-Weisbach', 'minor losses'],
  outline: [
    'Laminar flow; Hagen–Poiseuille',
    'Turbulent flow; Colebrook; figure: Moody diagram',
    'Minor losses; compressible pipe flow',
  ],
})
