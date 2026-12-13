import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useCart from '@/context/cart/useCart.js'
import { formatCurrency } from '@/utils/formatCurrency.js'

function CartPanel() {
  const { t, i18n } = useTranslation()
  const { items, itemCount, subtotal, setQuantity, removeItem } = useCart()

  return (
    <aside className="cart-panel" aria-label={t('cart.label')}>
      <div className="cart-panel__heading">
        <h2>{t('cart.title')}</h2>
        <span aria-label={t('cart.itemCount', { count: itemCount })}>
          {itemCount}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="empty-message">{t('cart.empty')}</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <div>
                  <strong>{item.title}</strong>
                  <small>{formatCurrency(item.price, i18n.language)}</small>
                </div>
                <div className="quantity-control" aria-label={t('cart.quantityFor', { title: item.title })}>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    aria-label={t('cart.decrease', { title: item.title })}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    aria-label={t('cart.increase', { title: item.title })}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="link-button"
                  onClick={() => removeItem(item.id)}
                >
                  {t('cart.remove')}
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <span>{t('cart.subtotal')}</span>
            <strong>{formatCurrency(subtotal, i18n.language)}</strong>
          </div>
          <Link className="button button--primary button--full" to="/checkout">
            {t('cart.checkout')}
          </Link>
        </>
      )}
    </aside>
  )
}

export default CartPanel
