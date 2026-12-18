import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'
import AuthPageLayout from '@/components/auth/AuthPageLayout.jsx'
import '@/styles/account.css'

function ResetPasswordPage() {
  const { t } = useTranslation()
  const { isAuthenticated, resetPassword } = useAuth()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) return <Navigate to="/profile" replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    if (password !== confirmPassword) {
      setError(t('auth.passwordMismatch'))
      return
    }

    setIsSubmitting(true)
    try {
      const result = await resetPassword(token, password)
      if (!result.success) {
        setError(result.reason === 'invalidPassword'
          ? t('auth.passwordTooShort')
          : t('auth.resetLinkInvalid'))
        return
      }
      setIsComplete(true)
    } catch {
      setError(t('auth.resetError'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthPageLayout labelledBy="reset-password-title">
      {isComplete ? (
        <div className="account-login__card">
          <header className="account-login__heading">
            <h1 id="reset-password-title">{t('auth.resetCompleteTitle')}</h1>
          </header>
          <p className="account-status account-status--success" role="status">
            {t('auth.resetCompleteDescription')}
          </p>
          <Link className="button button--primary button--full" to="/login">
            {t('auth.backToLogin')}
          </Link>
        </div>
      ) : !token ? (
        <div className="account-login__card">
          <header className="account-login__heading">
            <h1 id="reset-password-title">{t('auth.resetTitle')}</h1>
          </header>
          <p className="account-status account-status--error" role="alert">
            {t('auth.resetLinkInvalid')}
          </p>
          <Link to="/forgot-password">{t('auth.requestNewLink')}</Link>
        </div>
      ) : (
        <form className="account-login__card" onSubmit={handleSubmit}>
          <header className="account-login__heading">
            <h1 id="reset-password-title">{t('auth.resetTitle')}</h1>
            <p>{t('auth.resetDescription')}</p>
          </header>

          <label className="account-field">
            <span>{t('login.password')}</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              minLength="8"
              required
            />
          </label>

          <label className="account-field">
            <span>{t('auth.confirmPassword')}</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
              minLength="8"
              required
            />
          </label>

          {error && <p className="account-status account-status--error" role="alert">{error}</p>}

          <button
            type="submit"
            className="button button--primary button--full account-login__submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? t('auth.working') : t('auth.resetSubmit')}
          </button>
        </form>
      )}
    </AuthPageLayout>
  )
}

export default ResetPasswordPage
