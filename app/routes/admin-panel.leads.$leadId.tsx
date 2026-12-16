import type { MetaFunction } from 'react-router'
import { AdminLeadPage } from 'app/Custom/pages/AdminLeads/LeadPage'

export const meta: MetaFunction = () => [
  { title: 'Карточка лида' },
  { name: 'robots', content: 'noindex, nofollow' },
]
export default AdminLeadPage
