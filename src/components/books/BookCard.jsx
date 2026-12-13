import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import BookCover from '@/components/books/BookCover.jsx'
import { formatCurrency } from '@/utils/formatCurrency.js'

function BookCard({ book }) {
  const { t, i18n } = useTranslation()

  return (
    <article className="book-card">
      <BookCover book={book} />
      <div className="book-card__content">
        <p className="book-card__author">{book.author}</p>
        <h2>{book.title}</h2>
        <p className="book-card__price">
          {formatCurrency(book.price, i18n.language)}
        </p>
        <Link className="text-link" to={`/books/${book.id}`}>
          {t('books.viewDetail')}
        </Link>
      </div>
    </article>
  )
}

export default BookCard
