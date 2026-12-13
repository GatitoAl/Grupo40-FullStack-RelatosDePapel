import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function ShoppingLayout() {
  const { t } = useTranslation()

  return (
    <div className="shopping-layout">
      <div>
        <Outlet />
      </div>
      <aside className="cart-placeholder" aria-label={t('cart.label')}>
        <strong>{t('cart.title')}</strong>
        <p>{t('cart.placeholder')}</p>
      </aside>
    </div>
  )
}

export default ShoppingLayout
