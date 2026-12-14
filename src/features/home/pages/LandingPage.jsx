import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import BookCard from '@/components/books/BookCard.jsx'
import { getBookById } from '@/mocks/books.js'

const featuredBooks = ['cien-anos-de-soledad', 'la-sombra-del-viento', 'el-principito'].map(getBookById)

function LandingPage() {
  const { t } = useTranslation()

  return (
    <>
      <section className="landing-hero" aria-labelledby="landing-title">
        <div>
          <h1 id="landing-title">{t('landing.title')}</h1>
          <p>{t('landing.description')}</p>
          <Link className="button button--primary" to="/books">
            {t('landing.cta')}
          </Link>
        </div>
        <img src="/images/hero.webp" alt="" width="1150" height="627" fetchPriority="high" />
      </section>
      <section className="landing-selection" aria-labelledby="selection-title">
        <h2 id="selection-title">{t('landing.selection')}</h2>
        <div className="book-grid book-grid--featured">
          {featuredBooks.map((book) => <BookCard key={book.id} book={book} featured />)}
        </div>
      </section>
    </>
  )
}

export default LandingPage
