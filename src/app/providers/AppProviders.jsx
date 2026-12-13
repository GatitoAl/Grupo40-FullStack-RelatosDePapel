import { BrowserRouter } from 'react-router-dom'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'

function AppProviders({ children }) {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default AppProviders
