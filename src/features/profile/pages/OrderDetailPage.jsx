import { Link, useLocation, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import BookCover from '@/components/books/BookCover.jsx'
import BookDetailLink from '@/components/books/BookDetailLink.jsx'
import useOrders from '@/context/orders/useOrders.js'
import { formatCurrency } from '@/utils/formatCurrency.js'
import '@/styles/account.css'

function OrderDetailPage() {
  const { t, i18n } = useTranslation()
  const { orderId } = useParams()
  const location = useLocation()
  const { getOrderById } = useOrders()
  const order = getOrderById(orderId)
  const locale = i18n.language === 'en' ? 'en-GB' : 'es-ES'

  if (!order) {
    return (
      <section className="empty-state order-not-found" aria-labelledby="order-not-found-title">
        <h1 id="order-not-found-title">{t('profile.orderNotFound')}</h1>
        <Link className="button button--primary" to="/profile">
          {t('profile.backToOrders')}
        </Link>
      </section>
    )
  }

  return (
    <section className="order-detail" aria-labelledby="order-detail-title">
      <Link
        className="account-checkout__back"
        to={location.state?.returnTo ?? '/profile'}
        state={location.state?.returnState}
      >
        <span aria-hidden="true">←</span>
        {t('profile.backToOrders')}
      </Link>
      <header className="order-detail__heading">
        <div>
          <p className="profile-identity__eyebrow">{t('profile.orderDetails')}</p>
          <h1 id="order-detail-title">{order.id}</h1>
        </div>
        <span className="profile-order-card__status">{t(`profile.status.${order.status}`)}</span>
      </header>

      <div className="order-detail__meta">
        <div>
          <span>{t('profile.dateColumn')}</span>
          <time dateTime={order.date}>
            {new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short' }).format(
              new Date(order.date),
            )}
          </time>
        </div>
        <div>
          <span>{t('profile.itemsColumn')}</span>
          <strong>{t('profile.itemCount', { count: order.itemCount })}</strong>
        </div>
      </div>

      <article className="order-summary" aria-labelledby="order-items-title">
        <header className="order-summary__heading">
          <h2 id="order-items-title">{t('profile.orderItems')}</h2>
        </header>
        <ul className="order-summary__list">
          {order.items.map((item) => (
            <li className="order-summary__item" key={item.id}>
              <div className="order-summary__cover">
                <BookDetailLink
                  book={item}
                  className="order-summary__book-link"
                  aria-label={t('books.viewBookDetail', { title: item.title })}
                >
                  <BookCover book={item} size="checkout" />
                </BookDetailLink>
              </div>
              <div className="order-summary__content">
                <div className="order-summary__title-row">
                  <div>
                    <h3>
                      <BookDetailLink book={item} className="order-summary__title-link">
                        {item.title}
                      </BookDetailLink>
                    </h3>
                    <p>{item.author}</p>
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
          <strong>{formatCurrency(order.total, i18n.language)}</strong>
        </div>
      </article>
    </section>
  )
}

export default OrderDetailPage
