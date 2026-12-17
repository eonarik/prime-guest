import type { MetaFunction } from 'react-router'
import { AdminLeadsPage } from 'app/Custom/pages/AdminLeads'

export const meta: MetaFunction = () => [
  { title: 'Лиды' },
  { name: 'robots', content: 'noindex, nofollow' },
]
export default AdminLeadsPage
