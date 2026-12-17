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
  const { addItem, items: cartItems, openCart } = useCart()
  const { getStock } = useInventory()
  const [addError, setAddError] = useState(false)
  const [selectedQuantity, setSelectedQuantity] = useState('1')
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
  const cartQuantity = cartItems.find((item) => item.id === book.id)?.quantity ?? 0
  const availableQuantity = Math.max(0, stock - cartQuantity)
  const requestedQuantity = Number(selectedQuantity)
  const canAddQuantity = Number.isSafeInteger(requestedQuantity)
    && requestedQuantity >= 1
    && requestedQuantity <= availableQuantity
  const quantityOutOfRange = Number.isSafeInteger(requestedQuantity)
    && (requestedQuantity < 1 || requestedQuantity > availableQuantity)
  const returnTo = location.state?.returnTo ?? '/books'

  function changeQuantity(nextQuantity) {
    const validQuantity = Number.isSafeInteger(nextQuantity) ? nextQuantity : 1
    setSelectedQuantity(String(Math.min(availableQuantity, Math.max(1, validQuantity))))
    setAddError(false)
  }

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
          {(addError || quantityOutOfRange) && <p role="alert">{t('bookDetail.stockLimit')}</p>}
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
          <div className="book-detail__purchase">
            <label className="quantity-picker">
              <span>{t('bookDetail.quantity')}</span>
              <span className="quantity-picker__controls">
                <button
                  type="button"
                  className="quantity-picker__step"
                  aria-label={t('bookDetail.decreaseQuantity')}
                  disabled={Number(selectedQuantity) <= 1}
                  onClick={() => changeQuantity(requestedQuantity - 1)}
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  max={availableQuantity}
                  step="1"
                  value={selectedQuantity}
                  aria-label={t('bookDetail.quantity')}
                  aria-describedby="book-quantity-limit"
                  disabled={availableQuantity === 0}
                  onChange={(event) => {
                    setSelectedQuantity(event.target.value)
                    setAddError(false)
                  }}
                />
                <button
                  type="button"
                  className="quantity-picker__step"
                  aria-label={t('bookDetail.increaseQuantity')}
                  disabled={requestedQuantity >= availableQuantity}
                  onClick={() => changeQuantity(requestedQuantity + 1)}
                >
                  +
                </button>
              </span>
              <span className="quantity-picker__hint" id="book-quantity-limit">
                {t('bookDetail.quantityLimit', { count: availableQuantity })}
              </span>
            </label>
            <button
              type="button"
              className="button button--primary"
              disabled={!canAddQuantity}
              onClick={() => {
                const result = addItem(book, requestedQuantity)
                setAddError(!result.success)
                if (result.success) {
                  setSelectedQuantity('1')
                  openCart()
                }
              }}
            >
              {t('bookDetail.addToCart')}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookDetailPage
