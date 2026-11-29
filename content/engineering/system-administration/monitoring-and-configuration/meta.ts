import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Centralised Monitoring and Configuration',
  summary: 'SNMP monitoring, DHCP, and centralised authentication with LDAP and Active Directory.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/system-administration/network-administration'],
  tags: ['SNMP', 'DHCP', 'LDAP', 'Active Directory', 'monitoring'],
  outline: [
    'SNMP and monitoring platforms',
    'RARP, BOOTP, DHCP',
    'LDAP; Active Directory overview',
  ],
})
