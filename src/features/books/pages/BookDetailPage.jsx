import { useTranslation } from 'react-i18next'

function BookDetailPage() {
  const { t } = useTranslation()

  return (
    <section className="page-card" aria-labelledby="book-detail-title">
      <h1 id="book-detail-title">{t('bookDetail.title')}</h1>
      <p>{t('bookDetail.placeholder')}</p>
    </section>
  )
}

export default BookDetailPage
