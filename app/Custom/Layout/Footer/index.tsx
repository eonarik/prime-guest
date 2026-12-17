import { useCallback } from 'react'
import type * as React from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useChatContext } from '../../components/Chat/ChatWidget/context'
import {
  FooterBottomStyled,
  FooterBrandStyled,
  FooterColumnStyled,
  FooterGlowStyled,
  FooterInnerStyled,
  FooterNavStyled,
  FooterStyled,
} from './styles'

export const Footer: React.FC = () => {
  const chat = useChatContext()
  const openChat = useCallback(() => chat.setIsOpen(true), [chat])

  return (
    <FooterStyled>
      <FooterGlowStyled aria-hidden="true" />
      <FooterInnerStyled>
        <FooterBrandStyled>
          <Link className="logo" to="/" aria-label="Prime Guest — на главную">
            Prime Guest<span>AI</span>
          </Link>
          <p>
            AI-фронт-офис: первый ответ, квалификация и бронь слота в одном
            диалоге.
          </p>
          <span className="status">
            <i aria-hidden="true" /> Демо-контур онлайн
          </span>
        </FooterBrandStyled>

        <FooterNavStyled aria-label="Навигация в футере">
          <FooterColumnStyled>
            <h3>Продукт</h3>
            <a href="/#flow">Как это работает</a>
            <Link to="/admin-panel/leads">Демо-админка</Link>
            <button type="button" onClick={openChat}>
              <Sparkles size={14} aria-hidden="true" /> Открыть ИИ-чат
            </button>
          </FooterColumnStyled>

          <FooterColumnStyled>
            <h3>Платформа</h3>
            <Link to="/calls">Видеозвонки</Link>
            <Link to="/docs">Документация</Link>
            <Link to="/concepts">Решения</Link>
          </FooterColumnStyled>

          <FooterColumnStyled>
            <h3>Контакты</h3>
            <a href="https://fi1osof.ru" target="_blank" rel="noreferrer">
              fi1osof.ru <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link to="/panel/profile">Профиль демо</Link>
            <Link to="/signin">Вход</Link>
          </FooterColumnStyled>
        </FooterNavStyled>
      </FooterInnerStyled>

      <FooterBottomStyled>
        <span>© 2026 Prime Guest</span>
        <span>
          Спроектировано и собрано на{' '}
          <a href="https://fi1osof.ru" target="_blank" rel="noreferrer">
            𝕱
          </a>
        </span>
      </FooterBottomStyled>
    </FooterStyled>
  )
}
