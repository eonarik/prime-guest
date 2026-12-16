import type { MetaFunction } from 'react-router'
import { AdminAnalyticsPage } from 'app/Custom/pages/AdminAnalytics'

export const meta: MetaFunction = () => [
  { title: 'Аналитика' },
  { name: 'robots', content: 'noindex, nofollow' },
]
export default AdminAnalyticsPage
