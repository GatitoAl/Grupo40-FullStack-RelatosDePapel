import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import BookCard from '@/components/books/BookCard.jsx'
import Pagination from '@/components/common/Pagination.jsx'
import SearchFilters from '@/components/common/SearchFilters.jsx'
import useInventory from '@/context/inventory/useInventory.js'
import books, { bookCategories, fetchBooks } from '@/mocks/books.js'

const PAGE_SIZE = 20

const emptyResult = {
  items: [],
  total: 0,
  page: 1,
  pageSize: PAGE_SIZE,
  totalPages: 1,
}

function parsePage(pageParam) {
  if (pageParam === null) return 1

  const page = Number(pageParam)
  return Number.isSafeInteger(page) && page > 0 ? page : 1
}

function BooksPage() {
  const { t } = useTranslation()
  const { getStock } = useInventory()
  const [completedRequest, setCompletedRequest] = useState({
    key: null,
    result: emptyResult,
    error: false,
  })
  const [retryCount, setRetryCount] = useState(0)
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? 'all'
  const pageParam = searchParams.get('page')
  const requestedPage = parsePage(pageParam)
  const availableBookIds = useMemo(
    () => new Set(books.filter((book) => getStock(book.id) > 0).map((book) => book.id)),
    [getStock],
  )
  const availabilityKey = [...availableBookIds].join(',')
  const requestKey = JSON.stringify([pageParam, requestedPage, query, category, retryCount, availabilityKey])
  const isCurrentRequest = completedRequest.key === requestKey
  const result = completedRequest.result
  const isLoading = !isCurrentRequest
  const requestError = isCurrentRequest && completedRequest.error
  const firstDisplayedBook = result.total > 0
    ? (result.page - 1) * result.pageSize + 1
    : 0
  const lastDisplayedBook = firstDisplayedBook + result.items.length - 1

  useEffect(() => {
    const controller = new AbortController()
    let isRequestActive = true

    fetchBooks({
      page: requestedPage,
      pageSize: PAGE_SIZE,
      query,
      category,
      availableBookIds,
      signal: controller.signal,
    })
      .then((response) => {
        if (!isRequestActive) return

        setCompletedRequest({ key: requestKey, result: response, error: false })

        if (pageParam !== String(response.page) && (pageParam !== null || response.page !== 1)) {
          setSearchParams((params) => {
            if (response.page === 1) params.delete('page')
            else params.set('page', String(response.page))
            return params
          }, { replace: true })
        }
      })
      .catch((error) => {
        if (!isRequestActive || error.name === 'AbortError') return
        setCompletedRequest({ key: requestKey, result: emptyResult, error: true })
      })

    return () => {
      isRequestActive = false
      controller.abort()
    }
  }, [availableBookIds, category, pageParam, query, requestKey, requestedPage, setSearchParams])

  function navigateToPage(page) {
    setSearchParams((params) => {
      if (page === 1) params.delete('page')
      else params.set('page', String(page))
      return params
    })
  }

  function updateFilter(key, value) {
    setSearchParams((params) => {
      if (value) params.set(key, value)
      else params.delete(key)
      params.delete('page')
      return params
    }, { replace: true })
  }

  function clearFilters() {
    setSearchParams((params) => {
      params.delete('q')
      params.delete('category')
      params.delete('page')
      return params
    }, { replace: true })
  }

  return (
    <section aria-labelledby="books-title" aria-busy={isLoading}>
      <div className="catalog-heading">
        <h1 id="books-title">{t('books.title')}</h1>
        <SearchFilters
          query={query}
          category={category}
          categories={bookCategories}
          onQueryChange={(nextQuery) => updateFilter('q', nextQuery)}
          onCategoryChange={(nextCategory) => updateFilter('category', nextCategory === 'all' ? '' : nextCategory)}
        />
      </div>

      <p className="result-count" aria-live="polite">
        {isLoading
          ? t('books.loading')
          : t('books.results', { count: result.total })}
        {!isLoading && result.total > 0 && (
          <> · {t('books.showing', {
            start: firstDisplayedBook,
            end: lastDisplayedBook,
            total: result.total,
          })}</>
        )}
      </p>

      {requestError ? (
        <div className="empty-state" role="alert">
          <h2>{t('books.loadErrorTitle')}</h2>
          <p>{t('books.loadError')}</p>
          <button type="button" className="button" onClick={() => setRetryCount((count) => count + 1)}>
            {t('books.retry')}
          </button>
        </div>
      ) : result.items.length > 0 ? (
        <>
          <div className="book-grid pagination-page-enter" key={result.page}>
            {result.items.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            disabled={isLoading}
            onPageChange={navigateToPage}
          />
        </>
      ) : !isLoading ? (
        <div className="empty-state">
          <h2>{t('books.noResultsTitle')}</h2>
          <p>{t('books.noResults')}</p>
          <button type="button" className="button" onClick={clearFilters}>
            {t('books.clearFilters')}
          </button>
        </div>
      ) : null}
    </section>
  )
}

export default BooksPage
