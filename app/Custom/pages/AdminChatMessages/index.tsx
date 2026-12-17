import React from 'react'
import { Link } from 'react-router'
import { useAppContext } from 'app/Custom/components/AppContext'
import { AdminNav } from 'app/Custom/ui/molecules/AdminNav'
import { AdminChatMessagesStyled } from './styles'
import { MessageList } from './MessageList'

export const AdminChatMessagesPage: React.FC = () => {
  const { user, userLoading = true } = useAppContext() ?? {}
  return (
    <AdminChatMessagesStyled>
      <h1 tabIndex={-1}>Сообщения чат-помощника</h1>
      {userLoading ? (
        <p role="status">Проверка доступа…</p>
      ) : user?.sudo === true ? (
        <>
          <AdminNav />
          <MessageList />
        </>
      ) : (
        <p>
          Доступ разрешён только администраторам.{' '}
          {!user && <Link to="/signin">Войти</Link>}
        </p>
      )}
    </AdminChatMessagesStyled>
  )
}
