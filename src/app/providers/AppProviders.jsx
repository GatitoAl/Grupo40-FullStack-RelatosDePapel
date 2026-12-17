import { BrowserRouter } from 'react-router-dom'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'
import InventoryProvider from '@/context/inventory/InventoryProvider.jsx'

function AppProviders({ children }) {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <InventoryProvider>
          <CartProvider>{children}</CartProvider>
        </InventoryProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default AppProviders
