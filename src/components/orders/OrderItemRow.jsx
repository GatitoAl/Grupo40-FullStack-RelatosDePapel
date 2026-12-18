import { useTranslation } from 'react-i18next'
import BookCover from '@/components/books/BookCover.jsx'
import BookDetailLink from '@/components/books/BookDetailLink.jsx'
import { formatCurrency } from '@/utils/formatCurrency.js'

function OrderItemRow({ item, linkToBook = false, subtitle }) {
  const { t, i18n } = useTranslation()

  return (
    <li className="order-summary__item">
      <div className="order-summary__cover">
        {linkToBook ? (
          <BookDetailLink
            book={item}
            className="order-summary__book-link"
            aria-label={t('books.viewBookDetail', { title: item.title })}
          >
            <BookCover book={item} size="checkout" />
          </BookDetailLink>
        ) : (
          <BookCover book={item} size="checkout" />
        )}
      </div>
      <div className="order-summary__content">
        <div className="order-summary__title-row">
          <div>
            <h3>
              {linkToBook ? (
                <BookDetailLink book={item} className="order-summary__title-link">
                  {item.title}
                </BookDetailLink>
              ) : item.title}
            </h3>
            <p>{subtitle ?? item.author}</p>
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
  )
}

export default OrderItemRow
