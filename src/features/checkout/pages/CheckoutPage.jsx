import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import BookCover from '@/components/books/BookCover.jsx'
import useCart from '@/context/cart/useCart.js'
import useInventory from '@/context/inventory/useInventory.js'
import useOrders from '@/context/orders/useOrders.js'
import { formatCurrency } from '@/utils/formatCurrency.js'
import '@/styles/account.css'

function CheckoutPage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { items, itemCount, subtotal, clearCart } = useCart()
  const { purchase } = useInventory()
  const { createOrder } = useOrders()
  const [stockError, setStockError] = useState(false)

  const handlePayment = () => {
    const result = purchase(items)
    if (!result.success) {
      setStockError(true)
      return
    }

    setStockError(false)
    createOrder(items)
    window.alert(t('checkout.successAlert'))
    clearCart()
    navigate('/books', { replace: true })
  }

  return (
    <section className="account-checkout" aria-labelledby="checkout-title">
      <Link className="account-checkout__back" to="/books">
        <span aria-hidden="true">←</span>
        {t('checkout.backToCatalog')}
      </Link>
      <h1 id="checkout-title">{t('checkout.title')}</h1>

      {items.length === 0 ? (
        <div className="empty-state account-empty-state">
          <h2>{t('checkout.emptyTitle')}</h2>
          <p>{t('checkout.emptyDescription')}</p>
          <Link className="button button--primary" to="/books">
            {t('checkout.backToCatalog')}
          </Link>
        </div>
      ) : (
        <div className="account-checkout__grid">
          <article className="order-summary" aria-labelledby="order-summary-title">
            <header className="order-summary__heading">
              <h2 id="order-summary-title">{t('checkout.summary')}</h2>
              <span>{t('checkout.itemCount', { count: itemCount })}</span>
            </header>

            <ul className="order-summary__list">
              {items.map((item) => (
                <li className="order-summary__item" key={item.id}>
                  <div className="order-summary__cover">
                    <BookCover book={item} size="checkout" />
                  </div>
                  <div className="order-summary__content">
                    <div className="order-summary__title-row">
                      <div>
                        <h3>{item.title}</h3>
                        <p>{t('checkout.printedCopy')}</p>
                      </div>
                      <strong>{formatCurrency(item.price * item.quantity, i18n.language)}</strong>
                    </div>
                    <div className="order-summary__meta">
                      <span>{t('checkout.quantityLabel', { count: item.quantity })}</span>
                      <span>
                        {t('checkout.priceLabel', {
                          price: formatCurrency(item.price, i18n.language),
                        })}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="order-summary__total">
              <span>{t('checkout.total')}</span>
              <strong>{formatCurrency(subtotal, i18n.language)}</strong>
            </div>
          </article>

          <aside className="payment-confirmation" aria-labelledby="payment-confirmation-title">
            <h2 id="payment-confirmation-title">
              {t('checkout.confirmation')}
            </h2>
            <div className="payment-confirmation__notice">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3 5.5 5.8v5.5c0 4.1 2.7 7.8 6.5 9.1 3.8-1.3 6.5-5 6.5-9.1V5.8L12 3Zm3.1 7.1-3.8 4-2.1-2.1 1.2-1.2.9.9 2.6-2.8 1.2 1.2Z" />
              </svg>
              <div>
                <h3>{t('checkout.simulatedPaymentLabel')}</h3>
                <p>{t('checkout.confirmationDescription')}</p>
              </div>
            </div>
            <button
              type="button"
              className="button button--primary button--full payment-confirmation__button"
              onClick={handlePayment}
            >
              {t('checkout.pay', {
                total: formatCurrency(subtotal, i18n.language),
              })}
            </button>
            {stockError && (
              <p className="payment-confirmation__error" role="alert">
                {t('checkout.stockUnavailable')}
              </p>
            )}
          </aside>
        </div>
      )}
    </section>
  )
}

export default CheckoutPage
