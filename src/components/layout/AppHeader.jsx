import { startTransition } from 'react'
import { NavLink, useMatch, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher.jsx'
import useAuth from '@/context/auth/useAuth.js'
import useCart from '@/context/cart/useCart.js'

function AppHeader() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAuthenticated, logout } = useAuth()
  const { isOpen, itemCount, openCart, closeCart } = useCart()
  const shoppingRoute = useMatch('/books/*')

  const handleLogout = () => {
    startTransition(() => {
      logout()
      navigate('/', { replace: true })
    })
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        {t('a11y.skipToContent')}
      </a>
      <div className="header-inner">
        <NavLink className="brand" to="/">
          <span className="book-mark" aria-hidden="true" />
          {t('brand')}
        </NavLink>
        <nav aria-label={t('nav.primary')}>
          <NavLink to="/" end>{t('nav.home')}</NavLink>
          <NavLink to="/books">{t('nav.catalog')}</NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/profile">{t('nav.profile')}</NavLink>
              <button type="button" className="nav-button" onClick={handleLogout}>
                {t('nav.logout')}
              </button>
            </>
          ) : (
            <NavLink to="/login">{t('nav.login')}</NavLink>
          )}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher />
          {shoppingRoute && (
            <button
              type="button"
              className="cart-toggle"
              aria-expanded={isOpen}
              aria-controls={isOpen ? 'shopping-cart' : undefined}
              aria-label={t('cart.trigger', { count: itemCount })}
              onClick={isOpen ? closeCart : openCart}
            >
              <span className="bag-icon" aria-hidden="true" />
              <span className="cart-count" aria-hidden="true">{itemCount}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default AppHeader
