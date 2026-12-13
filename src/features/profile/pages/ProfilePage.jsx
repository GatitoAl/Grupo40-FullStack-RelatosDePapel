import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'
import { mockOrders } from '@/mocks/account.js'
import { formatCurrency } from '@/utils/formatCurrency.js'

function ProfilePage() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const recentOrders = mockOrders.slice(0, 5)
  const locale = i18n.language === 'en' ? 'en-GB' : 'es-ES'

  return (
    <section aria-labelledby="profile-title">
      <div className="profile-hero">
        <div className="profile-avatar" aria-hidden="true">
          {user.name
            .split(' ')
            .map((part) => part[0])
            .slice(0, 2)
            .join('')}
        </div>
        <div>
          <p className="eyebrow">{t('profile.eyebrow')}</p>
          <h1 id="profile-title">{t('profile.greeting', { name: user.name })}</h1>
          <p>{user.email}</p>
        </div>
      </div>

      <div className="profile-grid">
        <article className="profile-card">
          <h2>{t('profile.details')}</h2>
          <dl className="profile-details">
            <div>
              <dt>{t('profile.memberSince')}</dt>
              <dd>{new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(new Date(`${user.memberSince}T12:00:00`))}</dd>
            </div>
            <div>
              <dt>{t('profile.favoriteGenre')}</dt>
              <dd>{user.favoriteGenre[i18n.language === 'en' ? 'en' : 'es']}</dd>
            </div>
          </dl>
        </article>

        <section className="orders-section" aria-labelledby="orders-title">
          <div className="orders-heading">
            <h2 id="orders-title">{t('profile.ordersTitle')}</h2>
            <span>{t('profile.latestFive')}</span>
          </div>
          <div className="order-list">
            {recentOrders.map((order) => (
              <article className="order-card" key={order.id} data-testid="order-card">
                <div>
                  <strong>{order.id}</strong>
                  <time dateTime={order.date}>
                    {new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(`${order.date}T12:00:00`))}
                  </time>
                </div>
                <p>{order.titles.join(' · ')}</p>
                <div>
                  <span>{t('profile.bookCount', { count: order.bookCount })}</span>
                  <strong>{formatCurrency(order.total, i18n.language)}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

export default ProfilePage
