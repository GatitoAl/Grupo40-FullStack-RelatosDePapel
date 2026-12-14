import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import BookCover from '@/components/books/BookCover.jsx'
import { formatCurrency } from '@/utils/formatCurrency.js'

function BookCard({ book, featured = false }) {
  const { t, i18n } = useTranslation()
  const titleId = `book-${book.id}`
  const Heading = featured ? 'h3' : 'h2'

  return (
    <article className="book-card" aria-labelledby={titleId}>
      <BookCover book={book} />
      <div className="book-card__content">
        <Heading id={titleId}>{book.title}</Heading>
        <p className="book-card__author">{book.author}</p>
        <div className="book-card__actions">
          <span className="book-card__price">{formatCurrency(book.price, i18n.language)}</span>
          <Link
            className="book-card__link text-link"
            to={`/books/${book.id}`}
            aria-label={t('books.viewBookDetail', { title: book.title })}
          >
            {featured ? <span className="visually-hidden">{t('books.viewDetail')}</span> : t('books.viewDetail')}
          </Link>
        </div>
      </div>
    </article>
  )
}

export default BookCard
