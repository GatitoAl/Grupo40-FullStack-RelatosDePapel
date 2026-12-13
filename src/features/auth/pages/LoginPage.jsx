import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'

function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAuthenticated, login } = useAuth()
  const [email, setEmail] = useState('lucia@relatosdepapel.es')
  const [password, setPassword] = useState('relatos40')

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    login(email)
    navigate('/profile', { replace: true })
  }

  return (
    <section className="auth-layout" aria-labelledby="login-title">
      <div className="auth-intro">
        <p className="eyebrow">{t('login.eyebrow')}</p>
        <h1 id="login-title">{t('login.title')}</h1>
        <p>{t('login.description')}</p>
      </div>
      <form className="form-card" onSubmit={handleSubmit}>
        <label>
          <span>{t('login.email')}</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label>
          <span>{t('login.password')}</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            minLength="6"
            required
          />
        </label>
        <button type="submit" className="button button--primary button--full">
          {t('login.submit')}
        </button>
        <p className="form-note">{t('login.demoNote')}</p>
      </form>
    </section>
  )
}

export default LoginPage
