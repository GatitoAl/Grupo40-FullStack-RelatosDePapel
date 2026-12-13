import { useTranslation } from 'react-i18next'

function BooksPage() {
  const { t } = useTranslation()

  return (
    <section className="page-card" aria-labelledby="books-title">
      <h1 id="books-title">{t('books.title')}</h1>
      <p>{t('books.placeholder')}</p>
    </section>
  )
}

export default BooksPage
