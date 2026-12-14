import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'
import '@/styles/account.css'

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
    <section className="account-login" aria-labelledby="login-title">
      <div className="account-login__panel">
        <form className="account-login__card" onSubmit={handleSubmit}>
          <header className="account-login__heading">
            <h1 id="login-title">{t('login.title')}</h1>
            <p>{t('login.demoAccess')}</p>
          </header>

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
              minLength="6"
              required
            />
          </label>

          <button type="submit" className="button button--primary button--full account-login__submit">
            {t('login.submit')}
          </button>
        </form>
      </div>

      <figure className="account-login__visual" aria-hidden="true">
        <img src="/images/lectura.webp" alt="" width="1000" height="545" />
      </figure>
    </section>
  )
}

export default LoginPage
