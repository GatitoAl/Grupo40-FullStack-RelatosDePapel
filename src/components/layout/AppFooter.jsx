import { useTranslation } from 'react-i18next'

function AppFooter() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <strong>{t('brand')}</strong>
        <p>{t('footer')}</p>
      </div>
    </footer>
  )
}

export default AppFooter
