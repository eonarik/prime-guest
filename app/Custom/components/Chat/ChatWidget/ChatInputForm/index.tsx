import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Phone } from 'lucide-react'
import { InlineHint } from 'app/Custom/ui/atoms/InlineHint'
import {
  ChatField,
  ChatForm,
  ChatTextarea,
  SendButton,
  StopButton,
} from '../styles'
import { useChatContext } from '../context'
import { formatPhoneInput, isPhoneLike } from './formatPhone'

export const ChatInputForm: React.FC = () => {
  const {
    placeholder,
    isLoading,
    submitMessage,
    stopStreaming,
    initialMessage,
    initialMessageSetter,
  } = useChatContext()

  const [inputValue, setInputValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const phoneDetected = isPhoneLike(inputValue)

  useEffect(() => {
    if (initialMessage) {
      setInputValue((prev) => {
        let result = prev
        if (initialMessage) {
          if (result !== initialMessage) {
            result = initialMessage
          }

          initialMessageSetter('')
        }

        return result
      })
    }
  }, [initialMessage, initialMessageSetter])

  const adjustTextareaHeight = useCallback(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(
        textarea.scrollHeight,
        window.innerHeight * 0.35,
      )}px`
    }
  }, [])

  useEffect(() => {
    adjustTextareaHeight()
  }, [inputValue, adjustTextareaHeight])

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value
      const formatted = formatPhoneInput(value)
      setInputValue(formatted)
      if (formatted !== value) {
        const textarea = e.currentTarget
        requestAnimationFrame(() => {
          textarea.setSelectionRange(formatted.length, formatted.length)
        })
      }
    },
    [],
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
        e.preventDefault()
        const message = inputValue.trim()
        if (message && !isLoading) {
          submitMessage(message)
          setInputValue('')
        }
      }
    },
    [inputValue, isLoading, submitMessage],
  )

  const handleFormSubmit = useCallback(
    (e: React.SubmitEvent) => {
      e.preventDefault()
      const message = inputValue.trim()
      if (message && !isLoading) {
        submitMessage(message)
        setInputValue('')
      }
    },
    [inputValue, isLoading, submitMessage],
  )

  return (
    <ChatField>
      <ChatForm onSubmit={handleFormSubmit}>
        <ChatTextarea
          aria-label="Сообщение помощнику"
          ref={textareaRef}
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          rows={1}
        />
        {isLoading ? (
          <StopButton
            aria-label="Остановить ответ"
            type="button"
            onClick={stopStreaming}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          </StopButton>
        ) : (
          <SendButton
            aria-label="Отправить сообщение"
            disabled={!inputValue.trim()}
            type="submit"
            data-has-text={!!inputValue.trim()}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </SendButton>
        )}
      </ChatForm>
      {phoneDetected && (
        <InlineHint icon={Phone} testId="chat-phone-hint">
          Номер пойдёт для подтверждения слота
        </InlineHint>
      )}
    </ChatField>
  )
}
