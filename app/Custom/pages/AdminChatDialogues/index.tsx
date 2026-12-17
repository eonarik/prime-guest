import type React from 'react'
import { Link } from 'react-router'
import { useAppContext } from 'app/Custom/components/AppContext'
import { AdminNav } from 'app/Custom/ui/molecules/AdminNav'
import { DialogueList } from './DialogueList'
import { AdminChatDialoguesStyled } from './styles'

export const AdminChatDialoguesPage: React.FC = () => {
  const { user, userLoading = true } = useAppContext() ?? {}
  return (
    <AdminChatDialoguesStyled>
      <h1 tabIndex={-1}>Диалоги чата</h1>
      {userLoading ? (
        <p role="status">Проверка доступа…</p>
      ) : user?.sudo === true ? (
        <>
          <AdminNav />
          <DialogueList />
        </>
      ) : (
        <p>
          Доступ разрешён только администраторам.{' '}
          {!user && <Link to="/signin">Войти</Link>}
        </p>
      )}
    </AdminChatDialoguesStyled>
  )
}
