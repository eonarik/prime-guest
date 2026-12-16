import type React from 'react'
import { Link, useSearchParams } from 'react-router'
import { useAppContext } from 'app/Custom/components/AppContext'
import { LeadKanban } from './LeadKanban'
import { LeadList } from './LeadList'
import { AdminLeadsStyled } from './styles'

export const AdminLeadsPage: React.FC = () => {
  const { user, userLoading = true } = useAppContext() ?? {}
  const [params] = useSearchParams()
  const view = params.get('view') === 'kanban' ? 'kanban' : 'list'
  return (
    <AdminLeadsStyled>
      <h1 tabIndex={-1}>Лиды</h1>
      {userLoading ? (
        <p role="status">Проверка доступа…</p>
      ) : user?.sudo === true ? (
        <>
          <nav aria-label="Навигация по админке">
            <Link to="/admin-panel">Админка</Link>
            <Link to="/admin-panel/chat/dialogues">Диалоги чата</Link>
            <Link to="/admin-panel/leads" aria-current={view === 'list'}>
              Список
            </Link>
            <Link
              to="/admin-panel/leads?view=kanban"
              aria-current={view === 'kanban'}
            >
              Канбан
            </Link>
          </nav>
          {view === 'kanban' ? <LeadKanban /> : <LeadList />}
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
