import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useCart from '@/context/cart/useCart.js'
import { formatCurrency } from '@/utils/formatCurrency.js'

function CheckoutPage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { items, subtotal, clearCart } = useCart()

  const handlePayment = () => {
    window.alert(t('checkout.successAlert'))
    clearCart()
    navigate('/books', { replace: true })
  }

  return (
    <section aria-labelledby="checkout-title">
      <div className="section-heading section-heading--single">
        <div>
          <p className="eyebrow">{t('checkout.eyebrow')}</p>
          <h1 id="checkout-title">{t('checkout.title')}</h1>
          <p>{t('checkout.description')}</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h2>{t('checkout.emptyTitle')}</h2>
          <p>{t('checkout.emptyDescription')}</p>
          <Link className="button button--primary" to="/books">
            {t('checkout.backToCatalog')}
          </Link>
        </div>
      ) : (
        <div className="checkout-grid">
          <div className="checkout-card">
            <h2>{t('checkout.summary')}</h2>
            <ul className="checkout-list">
              {items.map((item) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{t('checkout.quantity', { count: item.quantity })}</span>
                  </div>
                  <span>
                    {formatCurrency(item.price * item.quantity, i18n.language)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="checkout-total">
              <span>{t('checkout.total')}</span>
              <strong>{formatCurrency(subtotal, i18n.language)}</strong>
            </div>
          </div>
          <div className="checkout-card checkout-card--action">
            <h2>{t('checkout.simulatedPayment')}</h2>
            <p>{t('checkout.simulatedDescription')}</p>
            <button
              type="button"
              className="button button--primary button--full"
              onClick={handlePayment}
            >
              {t('checkout.pay', {
                total: formatCurrency(subtotal, i18n.language),
              })}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default CheckoutPage
