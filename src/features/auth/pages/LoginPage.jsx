import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'
import AuthPageLayout from '@/components/auth/AuthPageLayout.jsx'
import '@/styles/account.css'

function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, login } = useAuth()
  const [email, setEmail] = useState('lucia@relatosdepapel.es')
  const [password, setPassword] = useState('relatos40')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={location.state?.from ?? '/profile'} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      const result = await login(email, password)
      if (!result.success) {
        setError(t('login.invalidCredentials'))
        return
      }
      navigate(location.state?.from ?? '/profile', { replace: true })
    } catch {
      setError(t('login.error'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthPageLayout labelledBy="login-title">
      <form className="account-login__card" onSubmit={handleSubmit}>
        <header className="account-login__heading">
          <h1 id="login-title">{t('login.title')}</h1>
          <p>{t('login.demoAccess')}</p>
        </header>

        <p className="account-notice" role="note">{t('login.demoNote')}</p>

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

        <label className="account-field">
          <span>{t('login.password')}</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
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
          {isSubmitting ? t('auth.working') : t('login.submit')}
        </button>

        <div className="account-form-links">
          <Link to="/forgot-password" state={location.state}>{t('auth.forgotPassword')}</Link>
          <Link to="/register" state={location.state}>{t('auth.createAccount')}</Link>
        </div>
      </form>
    </AuthPageLayout>
  )
}

export default LoginPage
