import { BrowserRouter } from 'react-router-dom'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'
import InventoryProvider from '@/context/inventory/InventoryProvider.jsx'
import OrdersProvider from '@/context/orders/OrdersProvider.jsx'

function AppProviders({ children }) {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <OrdersProvider>
          <InventoryProvider>
            <CartProvider>{children}</CartProvider>
          </InventoryProvider>
        </OrdersProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default AppProviders
