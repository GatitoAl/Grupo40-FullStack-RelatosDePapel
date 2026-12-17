import { useEffect, useRef, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import BookCover from '@/components/books/BookCover.jsx'
import BookDetailLink from '@/components/books/BookDetailLink.jsx'
import useCart from '@/context/cart/useCart.js'
import { formatCurrency } from '@/utils/formatCurrency.js'

const drawerQuery = '(max-width: 900px)'

function subscribeToDrawer(onChange) {
  const media = window.matchMedia?.(drawerQuery)
  media?.addEventListener('change', onChange)
  return () => media?.removeEventListener('change', onChange)
}

function getDrawerSnapshot() {
  return window.matchMedia?.(drawerQuery).matches ?? false
}

function CartPanel() {
  const { t, i18n } = useTranslation()
  const { items, itemCount, subtotal, setQuantity, getStock, removeItem, closeCart } = useCart()
  const overlay = useSyncExternalStore(subscribeToDrawer, getDrawerSnapshot)
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    const panel = panelRef.current
    if (overlay) panel.showModal()
    closeRef.current.focus()

    function handleEscape(event) {
      if (event.key === 'Escape' && !event.defaultPrevented) closeCart()
    }

    if (!overlay) window.addEventListener('keydown', handleEscape)
    return () => {
      if (overlay && panel.open) panel.close()
      if (!overlay) window.removeEventListener('keydown', handleEscape)
      if (opener?.isConnected) opener.focus()
    }
  }, [closeCart, overlay])

  const Panel = overlay ? 'dialog' : 'aside'

  return (
    <Panel
      id="shopping-cart"
      ref={panelRef}
      className="cart-panel"
      aria-label={t('cart.label')}
      onCancel={overlay ? (event) => {
        event.preventDefault()
        closeCart()
      } : undefined}
    >
      <div className="cart-panel__heading">
        <h2>{t('cart.title')}</h2>
        <span role="status" aria-label={t('cart.itemCount', { count: itemCount })}>
          {t('cart.shortCount', { count: itemCount })}
        </span>
        <button
          ref={closeRef}
          type="button"
          className="cart-close"
          aria-label={t('cart.close')}
          onClick={closeCart}
        >
          ×
        </button>
      </div>
      <div className="cart-panel__body">
        {items.length === 0 ? (
          <p className="empty-message">{t('cart.empty')}</p>
        ) : (
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <BookDetailLink
                  book={item}
                  className="cart-item__cover-link"
                  aria-label={t('books.viewBookDetail', { title: item.title })}
                >
                  <BookCover book={item} size="thumb" />
                </BookDetailLink>
                <div className="cart-item__details">
                  <BookDetailLink book={item} className="cart-item__book-link">
                    {item.title}
                  </BookDetailLink>
                  <span>{formatCurrency(item.price, i18n.language)}</span>
                  <span>{t('cart.stockRemaining', { count: getStock(item.id) })}</span>
                  <div className="quantity-control" role="group" aria-label={t('cart.quantityFor', { title: item.title })}>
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
                      disabled={item.quantity >= getStock(item.id)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="link-button"
                    aria-label={t('cart.removeBook', { title: item.title })}
                    onClick={() => removeItem(item.id)}
                  >
                    {t('cart.remove')}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {items.length > 0 && (
        <div className="cart-panel__footer">
          <div className="cart-total">
            <span>{t('cart.subtotal')}</span>
            <strong>{formatCurrency(subtotal, i18n.language)}</strong>
          </div>
          <Link className="button button--primary button--full" to="/checkout" onClick={closeCart}>
            {t('cart.checkout')}
          </Link>
        </div>
      )}
    </Panel>
  )
}

export default CartPanel
