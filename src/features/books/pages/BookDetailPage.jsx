import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import BookCover from '@/components/books/BookCover.jsx'
import useCart from '@/context/cart/useCart.js'
import useInventory from '@/context/inventory/useInventory.js'
import { getBookById } from '@/mocks/books.js'
import { formatCurrency } from '@/utils/formatCurrency.js'

function BookDetailPage() {
  const { t, i18n } = useTranslation()
  const { id } = useParams()
  const location = useLocation()
  const { addItem, openCart } = useCart()
  const { getStock } = useInventory()
  const [addError, setAddError] = useState(false)
  const book = getBookById(id)

  if (!book) {
    return (
      <section className="empty-state" aria-labelledby="book-not-found-title">
        <h1 id="book-not-found-title">{t('bookDetail.notFound')}</h1>
        <Link className="button" to="/books">
          {t('bookDetail.backToCatalog')}
        </Link>
      </section>
    )
  }

  const stock = getStock(book.id)
  const returnTo = location.state?.returnTo ?? '/books'

  return (
    <section className="book-detail" aria-labelledby="book-detail-title">
      <Link className="back-link" to={returnTo} state={location.state?.returnState}>
        ← {returnTo.startsWith('/profile/orders/')
          ? t('profile.backToOrderDetails')
          : t('bookDetail.backToCatalog')}
      </Link>
      <div className="book-detail__grid">
        <div className="book-detail__cover">
          <BookCover book={book} size="large" />
        </div>
        <div className="book-detail__content">
          <p className="book-detail__author">{book.author}</p>
          <h1 id="book-detail-title">{book.title}</h1>
          <p className="book-detail__price">
            {formatCurrency(book.price, i18n.language)}
          </p>
          <p className="book-detail__stock">
            {stock > 0
              ? t('bookDetail.stockAvailable', { count: stock })
              : t('bookDetail.outOfStock')}
          </p>
          {addError && <p role="alert">{t('bookDetail.stockLimit')}</p>}
          <p className="book-detail__description">
            {book.description?.[i18n.language === 'en' ? 'en' : 'es'] ?? t('bookDetail.descriptionUnavailable')}
          </p>
          <dl className="book-facts">
            <div>
              <dt>{t('bookDetail.year')}</dt>
              <dd>{book.year ?? '—'}</dd>
            </div>
            <div>
              <dt>{t('bookDetail.pages')}</dt>
              <dd>{book.pages ?? '—'}</dd>
            </div>
            <div>
              <dt>ISBN</dt>
              <dd>{book.isbn ?? '—'}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="button button--primary"
            disabled={stock === 0}
            onClick={() => {
              const result = addItem(book)
              setAddError(!result.success)
              if (result.success) openCart()
            }}
          >
            {t('bookDetail.addToCart')}
          </button>
        </div>
      </div>
    </section>
  )
}

export default BookDetailPage
