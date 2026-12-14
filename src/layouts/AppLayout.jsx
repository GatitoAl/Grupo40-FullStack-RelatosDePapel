import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AppFooter from '@/components/layout/AppFooter.jsx'
import AppHeader from '@/components/layout/AppHeader.jsx'

function AppLayout() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage ?? 'es'

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <div className="app-shell">
      <AppHeader />
      <main id="main-content" className="page-shell" tabIndex={-1}>
        <Outlet />
      </main>
      <AppFooter />
    </div>
  )
}

export default AppLayout
