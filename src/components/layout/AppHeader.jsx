import { NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher.jsx'
import useAuth from '@/context/auth/useAuth.js'

function AppHeader() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAuthenticated, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        {t('a11y.skipToContent')}
      </a>
      <NavLink className="brand" to="/" aria-label={t('nav.home')}>
        {t('brand')}
      </NavLink>
      <nav aria-label={t('nav.primary')}>
        <NavLink to="/">{t('nav.home')}</NavLink>
        <NavLink to="/books">{t('nav.catalog')}</NavLink>
        <NavLink to="/profile">{t('nav.profile')}</NavLink>
        {isAuthenticated ? (
          <button type="button" className="nav-button" onClick={handleLogout}>
            {t('nav.logout')}
          </button>
        ) : (
          <NavLink to="/login">{t('nav.login')}</NavLink>
        )}
      </nav>
      <LanguageSwitcher />
    </header>
  )
}

export default AppHeader
