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
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t('books.eyebrow')}</p>
          <h1 id="books-title">{t('books.title')}</h1>
          <p>{t('books.description')}</p>
        </div>
        <label className="search-field">
          <span>{t('books.searchLabel')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('books.searchPlaceholder')}
          />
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
