import type React from 'react'
import { Link, useParams } from 'react-router'
import { useAppContext } from 'app/Custom/components/AppContext'
import { LeadDetail } from './LeadDetail'
import { AdminLeadsStyled } from './styles'

export const AdminLeadPage: React.FC = () => {
  const { leadId = '' } = useParams()
  const { user, userLoading = true } = useAppContext() ?? {}
  return (
    <AdminLeadsStyled>
      <h1 tabIndex={-1}>Карточка лида</h1>
      {userLoading ? (
        <p role="status">Проверка доступа…</p>
      ) : user?.sudo === true ? (
        <>
          <nav aria-label="Навигация по админке">
            <Link to="/admin-panel">Админка</Link>
            <Link to="/admin-panel/leads">Лиды</Link>
          </nav>
          <LeadDetail leadId={leadId} />
        </>
      ) : (
        <p>
          Доступ разрешён только администраторам.{' '}
          {!user && <Link to="/signin">Войти</Link>}
        </p>
      )}
    </AdminLeadsStyled>
  )
}
