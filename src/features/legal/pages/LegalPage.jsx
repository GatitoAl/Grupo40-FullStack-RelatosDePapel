import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import '@/styles/account.css'

const LEGAL_DOCUMENTS = ['notice', 'terms', 'privacy', 'cookies']

function LegalPage() {
  const { t } = useTranslation()
  const { document } = useParams()
  const isKnownDocument = LEGAL_DOCUMENTS.includes(document)
  const content = isKnownDocument
    ? t(`legal.documents.${document}`, { returnObjects: true })
    : null

  if (!content || typeof content !== 'object' || !Array.isArray(content.sections)) {
    return (
      <article className="legal-document page-card">
        <h1>{t('legal.documentNotFound')}</h1>
        <Link to="/">{t('notFound.cta')}</Link>
      </article>
    )
  }

  return (
    <article className="legal-document page-card">
      <Link className="account-checkout__back" to="/register">{t('legal.backToRegistration')}</Link>
      <p className="account-notice" role="note">{t('legal.demoDisclaimer')}</p>
      <h1>{content.title}</h1>
      <p className="legal-document__intro">{content.intro}</p>
      {content.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </section>
      ))}
    </article>
  )
}

export default LegalPage
