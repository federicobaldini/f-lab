import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Semiconductor Memories',
  summary: 'SRAM, DRAM and non-volatile memories.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/electronics/cmos-logic'],
  tags: ['SRAM', 'DRAM', 'flash memory', 'EEPROM'],
  outline: [
    'SRAM cell',
    'DRAM cell and refresh',
    'Non-volatile memories: EPROM, EEPROM, flash',
  ],
})
