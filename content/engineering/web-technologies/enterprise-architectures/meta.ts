import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Enterprise Architectures',
  summary: 'Multi-tier architectures, MVC for the Web, component–container models, inversion of control and aspect-oriented programming.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/web-technologies/persistence', 'engineering/software-engineering/design-patterns'],
  tags: ['MVC', 'multi-tier architecture', 'inversion of control', 'Spring', 'Enterprise JavaBeans'],
  outline: [
    'Multi-tier architectures; component–container model',
    'MVC and Model 2',
    'EJB; Spring (IoC, AOP, MVC); JSF',
  ],
})
