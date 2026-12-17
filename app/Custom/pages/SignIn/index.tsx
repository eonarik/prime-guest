import React, { useCallback } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { AuthProviders } from 'app/Custom/components/Auth/AuthProviders'
import { SignInForm } from 'app/Custom/components/Auth/SignInForm'
import { useAuthedRedirect } from 'app/Custom/components/Auth/hooks/useAuthedRedirect'
import { resolveNextPath } from 'app/Custom/components/Auth/helpers/signinLink'
import { useAppContext } from 'app/Custom/components/AppContext'
import { SignInPageStyled, SignInRegistrationStyled } from './styles'

export const SignInPage: React.FC = () => {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const redirectTo = resolveNextPath(params.get('next'))
  useAuthedRedirect(redirectTo)

  const { user, userLoading = true } = useAppContext() ?? {}
  const onSignedIn = useCallback(() => {
    void navigate(redirectTo, { replace: true })
  }, [navigate, redirectTo])

  return (
    <SignInPageStyled>
      <h1 tabIndex={-1}>Войти</h1>
      <p>Войдите в свою учётную запись.</p>
      <SignInForm
        loading={userLoading || Boolean(user)}
        onSuccessHandler={onSignedIn}
      />
      <AuthProviders
        referrerToken={params.get('referrerToken')}
        disabled={userLoading || Boolean(user)}
      />
      <SignInRegistrationStyled>
        <p>Нет аккаунта?</p>
        <Link to={`/signup${params.size ? `?${params}` : ''}`}>
          Создать учётную запись
        </Link>
      </SignInRegistrationStyled>
    </SignInPageStyled>
  )
}
