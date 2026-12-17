import type React from 'react'
import { Link, useLocation } from 'react-router'
import { AdminNavStyled } from './styles'

interface AdminSection {
  to: string
  label: string
  isCurrent: (pathname: string) => boolean
}

const sections: readonly AdminSection[] = [
  {
    to: '/admin-panel',
    label: 'Обзор',
    isCurrent: (pathname) =>
      pathname === '/admin-panel' || pathname === '/admin-panel/',
  },
  {
    to: '/admin-panel/leads',
    label: 'Лиды',
    isCurrent: (pathname) => pathname.startsWith('/admin-panel/leads'),
  },
  {
    to: '/admin-panel/analytics',
    label: 'Аналитика',
    isCurrent: (pathname) => pathname.startsWith('/admin-panel/analytics'),
  },
  {
    to: '/admin-panel/chat/dialogues',
    label: 'Диалоги',
    isCurrent: (pathname) => pathname.startsWith('/admin-panel/chat/dialogues'),
  },
  {
    to: '/admin-panel/chat/messages',
    label: 'Сообщения',
    isCurrent: (pathname) => pathname.startsWith('/admin-panel/chat/messages'),
  },
  {
    to: '/admin-panel/errors',
    label: 'Ошибки страниц',
    isCurrent: (pathname) => pathname.startsWith('/admin-panel/errors'),
  },
]

export const AdminNav: React.FC = () => {
  const { pathname } = useLocation()
  return (
    <AdminNavStyled aria-label="Разделы админки">
      {sections.map((section) => (
        <Link
          key={section.to}
          to={section.to}
          aria-current={section.isCurrent(pathname) ? 'page' : undefined}
        >
          {section.label}
        </Link>
      ))}
    </AdminNavStyled>
  )
}
