import type React from 'react'
import { Link, useParams } from 'react-router'
import { AdminNav } from 'app/Custom/ui/molecules/AdminNav'
import { Dialogue } from '../Dialogue'
import {
  AdminChatDialoguePageViewHeaderStyled,
  AdminChatDialoguePageViewStyled,
} from './styles'

export const AdminChatDialoguePageView: React.FC = () => {
  const { chatDialogueId } = useParams<{ chatDialogueId: string }>()
  return (
    <AdminChatDialoguePageViewStyled>
      <AdminChatDialoguePageViewHeaderStyled>
        <h1 tabIndex={-1}>Диалог чат-помощника</h1>

        <AdminNav />
        <p>
          <Link to="/admin-panel/chat/dialogues">← К списку диалогов</Link>
        </p>
      </AdminChatDialoguePageViewHeaderStyled>
      {chatDialogueId ? (
        <Dialogue chatDialogueId={chatDialogueId} />
      ) : (
        <p role="alert">Некорректный идентификатор диалога</p>
      )}
    </AdminChatDialoguePageViewStyled>
  )
}
