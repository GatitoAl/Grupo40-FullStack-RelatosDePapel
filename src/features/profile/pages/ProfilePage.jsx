import { useTranslation } from 'react-i18next'
import useAuth from '@/context/auth/useAuth.js'
import { mockOrders } from '@/mocks/account.js'
import { formatCurrency } from '@/utils/formatCurrency.js'
import '@/styles/account.css'

function ProfilePage() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const recentOrders = mockOrders.slice(0, 5)
  const locale = i18n.language === 'en' ? 'en-GB' : 'es-ES'
  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

  const formatDate = (date, style = 'medium') =>
    new Intl.DateTimeFormat(locale, { dateStyle: style }).format(
      new Date(`${date}T12:00:00`),
    )

  return (
    <section className="account-profile" aria-labelledby="profile-title">
      <div className="account-profile__identity">
        <header className="profile-identity">
          <div className="profile-identity__avatar" aria-hidden="true">
            {initials}
          </div>
          <div>
            <p className="profile-identity__eyebrow">
              {t('profile.personalAccount')}
            </p>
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
              <dd>{formatDate(user.memberSince, 'long')}</dd>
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
          <span>{t('profile.latestFiveOrders')}</span>
        </header>

        <div className="recent-orders__table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">{t('profile.orderColumn')}</th>
                <th scope="col">{t('profile.dateColumn')}</th>
                <th scope="col">{t('profile.amountColumn')}</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} data-testid="order-card">
                  <th scope="row">{order.id}</th>
                  <td>
                    <time dateTime={order.date}>{formatDate(order.date)}</time>
                  </td>
                  <td>{formatCurrency(order.total, i18n.language)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  )
}

export default ProfilePage
