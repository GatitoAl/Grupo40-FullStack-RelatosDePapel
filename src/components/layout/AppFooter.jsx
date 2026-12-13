import { useTranslation } from 'react-i18next'

function AppFooter() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <p>{t('footer')}</p>
    </footer>
  )
}

export default AppFooter
