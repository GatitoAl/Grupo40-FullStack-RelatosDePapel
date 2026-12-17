import { useEffect, useMemo } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import BookCover from '@/components/books/BookCover.jsx'
import BookDetailLink from '@/components/books/BookDetailLink.jsx'
import Pagination from '@/components/common/Pagination.jsx'
import SearchFilters from '@/components/common/SearchFilters.jsx'
import useOrders from '@/context/orders/useOrders.js'
import { getBookById } from '@/mocks/books.js'
import normalizeText from '@/utils/normalizeText.js'
import { formatCurrency } from '@/utils/formatCurrency.js'
import '@/styles/account.css'

const PAGE_SIZE = 5

function getValidPage(value) {
  const page = Number(value)
  return Number.isSafeInteger(page) && page > 0 ? page : 1
}

function OrderDetailPage() {
  const { t, i18n } = useTranslation()
  const { orderId } = useParams()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { getOrderById } = useOrders()
  const order = getOrderById(orderId)
  const query = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? 'all'
  const requestedPage = getValidPage(searchParams.get('page') ?? '1')
  const orderItems = useMemo(
    () => (order?.items ?? []).map((item) => ({
      ...item,
      categories: item.categories ?? getBookById(item.id)?.categories ?? [],
    })),
    [order],
  )
  const categoryOptions = useMemo(
    () => [...new Set(orderItems.flatMap((item) => item.categories))].sort(),
    [orderItems],
  )
  const normalizedQuery = normalizeText(query)
  const filteredItems = useMemo(
    () => orderItems.filter((item) => {
      const matchesCategory = category === 'all' || item.categories.includes(category)
      const matchesQuery = !normalizedQuery
        || normalizeText(`${item.title} ${item.author}`).includes(normalizedQuery)
      return matchesCategory && matchesQuery
    }),
    [category, normalizedQuery, orderItems],
  )
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
  const page = Math.min(requestedPage, totalPages)
  const visibleItems = filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const firstResult = filteredItems.length > 0 ? (page - 1) * PAGE_SIZE + 1 : 0
  const lastResult = firstResult + visibleItems.length - 1
  const locale = i18n.language === 'en' ? 'en-GB' : 'es-ES'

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
      params.delete('category')
      params.delete('page')
      return params
    }, { replace: true })
  }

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
        <SearchFilters
          query={query}
          category={category}
          categories={categoryOptions}
          onQueryChange={(nextQuery) => updateFilter('q', nextQuery)}
          onCategoryChange={(nextCategory) =>
            updateFilter('category', nextCategory === 'all' ? '' : nextCategory)}
          translationNamespace="orderDetail"
          categoriesNamespace="books.categories"
        />
        <p className="result-count" aria-live="polite">
          {t('orderDetail.results', { count: filteredItems.length })}
          {filteredItems.length > 0 && (
            <> · {t('books.showing', {
              start: firstResult,
              end: lastResult,
              total: filteredItems.length,
            })}</>
          )}
        </p>
        {visibleItems.length > 0 ? (
          <>
            <ul className="order-summary__list">
              {visibleItems.map((item) => (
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
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={navigateToPage}
              translationNamespace="orderDetail.paginationLabels"
            />
          </>
        ) : (
          <div className="empty-state order-items-empty">
            <h3>{t('orderDetail.noResultsTitle')}</h3>
            <p>{t('orderDetail.noResults')}</p>
            <button type="button" className="button" onClick={clearFilters}>
              {t('orderDetail.clearFilters')}
            </button>
          </div>
        )}
        <div className="order-summary__total">
          <span>{t('checkout.total')}</span>
          <strong>{formatCurrency(order.total, i18n.language)}</strong>
        </div>
      </article>
    </section>
  )
}

export default OrderDetailPage
