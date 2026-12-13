import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function LandingPage() {
  const { t } = useTranslation()

  return (
    <section className="page-card" aria-labelledby="landing-title">
      <p className="eyebrow">{t('landing.eyebrow')}</p>
      <h1 id="landing-title">{t('landing.title')}</h1>
      <p>{t('landing.description')}</p>
      <Link className="button-link" to="/books">
        {t('landing.cta')}
      </Link>
    </section>
  )
}

export default LandingPage
