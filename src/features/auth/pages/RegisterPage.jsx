import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'
import AuthPageLayout from '@/components/auth/AuthPageLayout.jsx'
import '@/styles/account.css'

function RegisterPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, register } = useAuth()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false,
    privacyAcknowledged: false,
    guardianDeclaration: false,
    marketingConsent: false,
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={location.state?.from ?? '/profile'} replace />
  }

  const updateField = (event) => {
    const { name, type, checked, value } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) {
      setError(t('auth.passwordMismatch'))
      return
    }

    setIsSubmitting(true)
    try {
      const result = await register(form)
      if (!result.success) {
        setError(t(`auth.${result.reason ?? 'registrationError'}`))
        return
      }
      navigate(location.state?.from ?? '/profile', { replace: true })
    } catch {
      setError(t('auth.registrationError'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthPageLayout labelledBy="register-title">
      <form className="account-login__card account-login__card--wide" onSubmit={handleSubmit}>
        <header className="account-login__heading">
          <h1 id="register-title">{t('auth.registerTitle')}</h1>
          <p>{t('auth.registerSubtitle')}</p>
        </header>

        <p className="account-notice" role="note">{t('legal.demoDisclaimer')}</p>

        <label className="account-field">
          <span>{t('auth.fullName')}</span>
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={updateField}
            autoComplete="name"
            maxLength="100"
            required
          />
        </label>

        <label className="account-field">
          <span>{t('login.email')}</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            autoComplete="email"
            maxLength="254"
            required
          />
        </label>

        <label className="account-field">
          <span>{t('login.password')}</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            autoComplete="new-password"
            minLength="8"
            required
          />
        </label>

        <label className="account-field">
          <span>{t('auth.confirmPassword')}</span>
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={updateField}
            autoComplete="new-password"
            minLength="8"
            required
          />
        </label>

        <fieldset className="account-consents">
          <legend>{t('auth.accountConditions')}</legend>
          <label className="account-checkbox">
            <input
              name="termsAccepted"
              type="checkbox"
              checked={form.termsAccepted}
              onChange={updateField}
              required
            />
            <span>{t('auth.acceptTerms')} <Link to="/legal/terms">{t('legal.termsLink')}</Link>.</span>
          </label>
          <label className="account-checkbox">
            <input
              name="privacyAcknowledged"
              type="checkbox"
              checked={form.privacyAcknowledged}
              onChange={updateField}
              required
            />
            <span>{t('auth.readPrivacy')} <Link to="/legal/privacy">{t('legal.privacyLink')}</Link>.</span>
          </label>
          <label className="account-checkbox">
            <input
              name="guardianDeclaration"
              type="checkbox"
              checked={form.guardianDeclaration}
              onChange={updateField}
              required
            />
            <span>{t('auth.guardianDeclaration')}</span>
          </label>
          <label className="account-checkbox">
            <input
              name="marketingConsent"
              type="checkbox"
              checked={form.marketingConsent}
              onChange={updateField}
            />
            <span>{t('auth.marketingConsent')}</span>
          </label>
        </fieldset>

        {error && <p className="account-status account-status--error" role="alert">{error}</p>}

        <button
          type="submit"
          className="button button--primary button--full account-login__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? t('auth.working') : t('auth.createAccount')}
        </button>

        <p className="account-form-footnote">
          {t('auth.haveAccount')} <Link to="/login" state={location.state}>{t('nav.login')}</Link>
        </p>
      </form>
    </AuthPageLayout>
  )
}

export default RegisterPage
