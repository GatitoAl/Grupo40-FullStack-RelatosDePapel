import { useEffect, useMemo } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Pagination from '@/components/common/Pagination.jsx'
import SearchFilters from '@/components/common/SearchFilters.jsx'
import useAuth from '@/context/auth/useAuth.js'
import useOrders from '@/context/orders/useOrders.js'
import normalizeText from '@/utils/normalizeText.js'
import { formatCurrency } from '@/utils/formatCurrency.js'
import '@/styles/account.css'

const PAGE_SIZE = 5

function getValidPage(value) {
  const page = Number(value)
  return Number.isSafeInteger(page) && page > 0 ? page : 1
}

function formatOrderDate(date, locale, style = 'medium') {
  return new Intl.DateTimeFormat(locale, { dateStyle: style }).format(new Date(date))
}

function ProfilePage() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const { orders } = useOrders()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const status = searchParams.get('status') ?? 'all'
  const requestedPage = getValidPage(searchParams.get('page') ?? '1')
  const filteredOrders = useMemo(() => {
    const normalizedQuery = normalizeText(query)

    return orders.filter((order) => {
      const matchesStatus = status === 'all' || order.status === status
      const searchableText = [
        order.id,
        ...order.items.flatMap((item) => [item.title, item.author]),
      ]
        .join(' ')
      const matchesQuery = !normalizedQuery || normalizeText(searchableText).includes(normalizedQuery)
      return matchesStatus && matchesQuery
    })
  }, [orders, query, status])
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE))
  const page = Math.min(requestedPage, totalPages)
  const visibleOrders = filteredOrders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const firstResult = filteredOrders.length > 0 ? (page - 1) * PAGE_SIZE + 1 : 0
  const lastResult = firstResult + visibleOrders.length - 1
  const locale = i18n.language === 'en' ? 'en-GB' : 'es-ES'
  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
  const orderStatuses = [...new Set(orders.map((order) => order.status))].sort()

  useEffect(() => {
    const pageParam = searchParams.get('page')
    if (pageParam === null || pageParam === String(page)) return

    setSearchParams((params) => {
      if (page === 1) params.delete('page')
      else params.set('page', String(page))
      return params
    }, { replace: true })
  }, [page, searchParams, setSearchParams])

  function updateFilter(key, value) {
    setSearchParams((params) => {
      if (value) params.set(key, value)
      else params.delete(key)
      params.delete('page')
      return params
    }, { replace: true })
  }

  function navigateToPage(nextPage) {
    setSearchParams((params) => {
      if (nextPage === 1) params.delete('page')
      else params.set('page', String(nextPage))
      return params
    })
  }

  function clearFilters() {
    setSearchParams((params) => {
      params.delete('q')
      params.delete('status')
      params.delete('page')
      return params
    }, { replace: true })
  }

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
          <span>{t('profile.orderCount', { count: filteredOrders.length })}</span>
        </header>

        {orders.length > 0 && (
          <SearchFilters
            query={query}
            category={status}
            categories={orderStatuses}
            onQueryChange={(nextQuery) => updateFilter('q', nextQuery)}
            onCategoryChange={(nextStatus) =>
              updateFilter('status', nextStatus === 'all' ? '' : nextStatus)}
            translationNamespace="profile"
            categoriesNamespace="profile.status"
          />
        )}

        {orders.length === 0 ? (
          <div className="empty-state profile-orders-empty">
            <h3>{t('profile.emptyOrdersTitle')}</h3>
            <p>{t('profile.emptyOrders')}</p>
            <Link className="button button--primary" to="/books">
              {t('profile.browseBooks')}
            </Link>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="empty-state profile-orders-empty">
            <h3>{t('profile.noMatchingOrders')}</h3>
            <button type="button" className="button" onClick={clearFilters}>
              {t('profile.clearOrderFilters')}
            </button>
          </div>
        ) : (
          <>
            <p className="result-count" aria-live="polite">
              {t('books.showing', {
                start: firstResult,
                end: lastResult,
                total: filteredOrders.length,
              })}
            </p>
            <ul className="profile-orders-list pagination-page-enter" key={page}>
              {visibleOrders.map((order) => (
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
                      state={{
                        returnTo: `${location.pathname}${location.search}`,
                        returnState: location.state,
                      }}
                      aria-label={t('profile.viewOrder', { id: order.id })}
                    >
                      {t('profile.viewDetails')}
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={navigateToPage}
              translationNamespace="profile.paginationLabels"
            />
          </>
        )}
      </section>
    </section>
  )
}

export default ProfilePage
