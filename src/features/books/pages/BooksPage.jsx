import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import BookCard from '@/components/books/BookCard.jsx'
import useBookSearch from '@/features/books/hooks/useBookSearch.js'
import books from '@/mocks/books.js'

function BooksPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const visibleBooks = useBookSearch(books, query)

  return (
    <section aria-labelledby="books-title">
      <div className="catalog-heading">
        <h1 id="books-title">{t('books.title')}</h1>
        <label className="search-field">
          <span>{t('books.searchLabel')}</span>
          <div className="search-field__control">
            <span aria-hidden="true" className="search-icon" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('books.searchPlaceholder')}
            />
          </div>
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        {t('books.results', { count: visibleBooks.length })}
      </p>

      {visibleBooks.length > 0 ? (
        <div className="book-grid">
          {visibleBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>{t('books.noResultsTitle')}</h2>
          <p>{t('books.noResults')}</p>
          <button type="button" className="button" onClick={() => setQuery('')}>
            {t('books.clearSearch')}
          </button>
        </div>
      )}
    </section>
  )
}

export default BooksPage
