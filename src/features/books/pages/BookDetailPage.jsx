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
  const [quantityLimitReached, setQuantityLimitReached] = useState(false)
  const [selectedQuantity, setSelectedQuantity] = useState('1')
  const book = getBookById(id)
  const descriptionLanguage = i18n.language === 'en' ? 'en' : 'es'
  const stock = book ? getStock(book.id) : 0
  const cartQuantity = book
    ? cartItems.find((item) => item.id === book.id)?.quantity ?? 0
    : 0
  const availableQuantity = Math.max(0, stock - cartQuantity)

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

  const parsedQuantity = Number(selectedQuantity)
  const boundedSelectedQuantity = selectedQuantity === ''
    ? ''
    : String(availableQuantity === 0
      ? 1
      : Number.isSafeInteger(parsedQuantity)
        ? Math.min(availableQuantity, Math.max(1, parsedQuantity))
        : 1)
  const requestedQuantity = Number(boundedSelectedQuantity)
  const canAddQuantity = Number.isSafeInteger(requestedQuantity)
    && requestedQuantity >= 1
    && requestedQuantity <= availableQuantity
  const returnTo = location.state?.returnTo ?? '/books'

  function changeQuantity(nextQuantity) {
    const validQuantity = Number.isSafeInteger(nextQuantity) ? nextQuantity : 1
    setSelectedQuantity(String(Math.min(availableQuantity, Math.max(1, validQuantity))))
    setAddError(false)
    setQuantityLimitReached(false)
  }

  function handleQuantityChange(value) {
    const digits = value.replace(/\D/g, '')
    setAddError(false)

    if (!digits) {
      setSelectedQuantity('')
      setQuantityLimitReached(false)
      return
    }

    const quantity = Number(digits)
    if (!Number.isSafeInteger(quantity) || quantity > availableQuantity) {
      setSelectedQuantity(String(availableQuantity))
      setQuantityLimitReached(true)
      return
    }

    setSelectedQuantity(String(quantity))
    setQuantityLimitReached(false)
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
          <p className="book-detail__description">
            {book.description?.[descriptionLanguage] ?? t('bookDetail.descriptionUnavailable')}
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
          {addError && <p className="book-detail__quantity-alert" role="alert">{t('bookDetail.stockLimit')}</p>}
          {quantityLimitReached && (
            <p className="book-detail__quantity-alert" role="alert">
              {t('bookDetail.quantityMaxReached', { count: availableQuantity })}
            </p>
          )}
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
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={boundedSelectedQuantity}
                  aria-label={t('bookDetail.quantity')}
                  aria-describedby="book-quantity-limit"
                  aria-invalid={selectedQuantity !== '' && !canAddQuantity}
                  disabled={availableQuantity === 0}
                  onChange={(event) => {
                    handleQuantityChange(event.target.value)
                  }}
                  onBlur={() => {
                    if (availableQuantity > 0 && !canAddQuantity) changeQuantity(1)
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
                  setQuantityLimitReached(false)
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
