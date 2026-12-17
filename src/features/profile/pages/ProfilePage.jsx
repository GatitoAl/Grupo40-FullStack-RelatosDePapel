import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'
import useOrders from '@/context/orders/useOrders.js'
import { formatCurrency } from '@/utils/formatCurrency.js'
import '@/styles/account.css'

function formatOrderDate(date, locale, style = 'medium') {
  const parsedDate = new Date(date)
  return new Intl.DateTimeFormat(locale, { dateStyle: style }).format(parsedDate)
}

function ProfilePage() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const { orders } = useOrders()
  const locale = i18n.language === 'en' ? 'en-GB' : 'es-ES'
  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

  return (
    <section className="account-profile" aria-labelledby="profile-title">
      <div className="account-profile__identity">
        <header className="profile-identity">
          <div className="profile-identity__avatar" aria-hidden="true">
            {initials}
          </div>
          <div>
            <p className="profile-identity__eyebrow">{t('profile.personalAccount')}</p>
            <h1 id="profile-title">{t('profile.greeting', { name: user.name })}</h1>
          </div>
        </header>

        <article className="profile-details-card" aria-labelledby="profile-details-title">
          <h2 id="profile-details-title" className="visually-hidden">
            {t('profile.details')}
          </h2>
          <dl>
            <div>
              <dt>{t('profile.email')}</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>{t('profile.memberSince')}</dt>
              <dd>{formatOrderDate(`${user.memberSince}T12:00:00`, locale, 'long')}</dd>
            </div>
            <div>
              <dt>{t('profile.favoriteGenre')}</dt>
              <dd>{user.favoriteGenre[i18n.language === 'en' ? 'en' : 'es']}</dd>
            </div>
          </dl>
        </article>
      </div>

      <section className="recent-orders" aria-labelledby="orders-title">
        <header className="recent-orders__heading">
          <h2 id="orders-title">{t('profile.ordersTitle')}</h2>
          <span>{t('profile.orderCount', { count: orders.length })}</span>
        </header>

        {orders.length === 0 ? (
          <div className="empty-state profile-orders-empty">
            <h3>{t('profile.emptyOrdersTitle')}</h3>
            <p>{t('profile.emptyOrders')}</p>
            <Link className="button button--primary" to="/books">
              {t('profile.browseBooks')}
            </Link>
          </div>
        ) : (
          <ul className="profile-orders-list">
            {orders.map((order) => (
              <li key={order.id}>
                <article className="profile-order-card">
                  <header className="profile-order-card__heading">
                    <h3>{order.id}</h3>
                    <span className="profile-order-card__status">
                      {t(`profile.status.${order.status}`)}
                    </span>
                  </header>
                  <dl>
                    <div>
                      <dt>{t('profile.dateColumn')}</dt>
                      <dd>
                        <time dateTime={order.date}>{formatOrderDate(order.date, locale)}</time>
                      </dd>
                    </div>
                    <div>
                      <dt>{t('profile.itemsColumn')}</dt>
                      <dd>{t('profile.itemCount', { count: order.itemCount })}</dd>
                    </div>
                    <div>
                      <dt>{t('profile.amountColumn')}</dt>
                      <dd>{formatCurrency(order.total, i18n.language)}</dd>
                    </div>
                  </dl>
                  <Link
                    className="button profile-order-card__link"
                    to={`/profile/orders/${order.id}`}
                    aria-label={t('profile.viewOrder', { id: order.id })}
                  >
                    {t('profile.viewDetails')}
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  )
}

export default ProfilePage
