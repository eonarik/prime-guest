import type React from 'react'
import { Link } from 'react-router'
import { signinLink } from 'app/Custom/components/Auth/helpers/signinLink'
import { useAppContext } from 'app/Custom/components/AppContext'
import { AdminNav } from 'app/Custom/ui/molecules/AdminNav'
import { AdminPageStyled } from './styles'

export const AdminPage: React.FC = () => {
  const { user, userLoading = true } = useAppContext() ?? {}
  return (
    <AdminPageStyled>
      <h1 tabIndex={-1}>Админка</h1>
      {userLoading ? (
        <p role="status">Проверка доступа…</p>
      ) : user?.sudo === true ? (
        <>
          <p className="intro">Управление сайтом</p>
          <AdminNav />
          <nav className="section-links" aria-label="Быстрый доступ к разделам">
            <Link className="section-card" to="/admin-panel/leads">
              <span>
                <strong>Лиды</strong>
                <span className="description">
                  Обращения из ИИ-чата: статус, контакт, саммари и запись.
                </span>
              </span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="section-card" to="/admin-panel/analytics">
              <span>
                <strong>Аналитика</strong>
                <span className="description">
                  Воронка лидов, конверсия в запись и доля автономных броней.
                </span>
              </span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="section-card" to="/admin-panel/errors">
              <span>
                <strong>Page errors</strong>
                <span className="description">
                  Review and resolve problematic URLs.
                </span>
              </span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="section-card" to="/admin-panel/chat/dialogues">
              <span>
                <strong>Диалоги чата</strong>
                <span className="description">
                  Диалоги от новых к старым. В каждой карточке — первое
                  сообщение.
                </span>
              </span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="section-card" to="/admin-panel/chat/messages">
              <span className="icon" aria-hidden="true">
                ☰
              </span>
              <span>
                <strong>Сообщения чата</strong>
                <span className="description">
                  Журнал сообщений пользователей и ответов помощника. Просмотр
                  полных диалогов.
                </span>
              </span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </nav>
        </>
      ) : (
        <p>
          Доступ разрешён только администраторам.{' '}
          {!user && <Link to={signinLink('/admin-panel')}>Войти</Link>}
        </p>
      )}
    </AdminPageStyled>
  )
}
