import type React from 'react'
import { Link, useParams } from 'react-router'
import { signinLink } from 'app/Custom/components/Auth/helpers/signinLink'
import { useAppContext } from 'app/Custom/components/AppContext'
import { AdminNav } from 'app/Custom/ui/molecules/AdminNav'
import { LeadDetail } from './LeadDetail'
import { AdminLeadsStyled } from './styles'

export const AdminLeadPage: React.FC = () => {
  const { leadId = '' } = useParams()
  const { user, userLoading = true } = useAppContext() ?? {}
  return (
    <AdminLeadsStyled>
      {userLoading ? (
        <>
          <h1 tabIndex={-1}>Карточка лида</h1>
          <p role="status">Проверка доступа…</p>
        </>
      ) : user?.sudo === true ? (
        <>
          <AdminNav />
          <LeadDetail leadId={leadId} />
        </>
      ) : (
        <>
          <h1 tabIndex={-1}>Карточка лида</h1>
          <p>
            Доступ разрешён только администраторам.{' '}
            {!user && (
              <Link to={signinLink(`/admin-panel/leads/${leadId}`)}>Войти</Link>
            )}
          </p>
        </>
      )}
    </AdminLeadsStyled>
  )
}
