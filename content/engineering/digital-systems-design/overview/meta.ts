import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Digital Systems Design: An Overview',
  summary: 'How digital systems are designed today: describe hardware in a language, map it onto an FPGA, or program a microcontroller.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['digital systems', 'FPGA', 'VHDL', 'microcontroller'],
  outline: [
    'Central question: implementing digital functions in hardware and firmware',
    'History: from discrete logic to programmable devices',
    'Map of the subject',
  ],
})
