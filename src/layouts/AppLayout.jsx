import { Outlet } from 'react-router-dom'
import AppFooter from '@/components/layout/AppFooter.jsx'
import AppHeader from '@/components/layout/AppHeader.jsx'

function AppLayout() {
  return (
    <div className="app-shell">
      <AppHeader />
      <main id="main-content" className="page-shell">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  )
}

export default AppLayout
