import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function AppFooter() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <strong>{t('brand')}</strong>
        <p>{t('footer')}</p>
        <nav className="footer-legal" aria-label={t('legal.footerLabel')}>
          <Link to="/legal/notice">{t('legal.noticeLink')}</Link>
          <Link to="/legal/terms">{t('legal.termsLink')}</Link>
          <Link to="/legal/privacy">{t('legal.privacyLink')}</Link>
          <Link to="/legal/cookies">{t('legal.cookiesLink')}</Link>
        </nav>
      </div>
    </footer>
  )
}

export default AppFooter
