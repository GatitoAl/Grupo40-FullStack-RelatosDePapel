import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'
import AuthPageLayout from '@/components/auth/AuthPageLayout.jsx'
import '@/styles/account.css'

function ForgotPasswordPage() {
  const { t } = useTranslation()
  const { isAuthenticated, requestPasswordReset } = useAuth()
  const [email, setEmail] = useState('')
  const [resetUrl, setResetUrl] = useState('')
  const [error, setError] = useState('')
  const [isSent, setIsSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) return <Navigate to="/profile" replace />

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      const result = requestPasswordReset(email)
      setIsSent(true)
      setResetUrl(result.resetToken
        ? `/reset-password?token=${encodeURIComponent(result.resetToken)}`
        : '')
    } catch {
      setError(t('auth.recoveryError'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthPageLayout labelledBy="forgot-password-title">
      <form className="account-login__card" onSubmit={handleSubmit}>
        <header className="account-login__heading">
          <h1 id="forgot-password-title">{t('auth.forgotTitle')}</h1>
          <p>{t('auth.forgotDescription')}</p>
        </header>

        <p className="account-notice" role="note">{t('auth.recoveryDemoNotice')}</p>

        <label className="account-field">
          <span>{t('login.email')}</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </label>

        {error && <p className="account-status account-status--error" role="alert">{error}</p>}
        {isSent && (
          <div className="account-status account-status--success" role="status">
            <p>{t('auth.recoverySent')}</p>
            {resetUrl && (
              <Link to={resetUrl}>{t('auth.openDemoResetLink')}</Link>
            )}
          </div>
        )}

        <button
          type="submit"
          className="button button--primary button--full account-login__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? t('auth.working') : t('auth.sendRecovery')}
        </button>

        <p className="account-form-footnote">
          <Link to="/login">{t('auth.backToLogin')}</Link>
        </p>
      </form>
    </AuthPageLayout>
  )
}

export default ForgotPasswordPage
