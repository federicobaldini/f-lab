import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cams and Motion Laws',
  summary: 'Motion laws and their coefficients, cam profile synthesis, pressure angle, and intermittent mechanisms.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/mechanisms-and-machines/linkage-kinematics'],
  tags: ['cam', 'motion law', 'pressure angle', 'Geneva mechanism'],
  outline: [
    'Motion laws: constant and trapezoidal acceleration',
    'Cam profile synthesis; pressure angle; undercutting',
    'Geneva (Maltese cross) and intermittent drives',
  ],
})
