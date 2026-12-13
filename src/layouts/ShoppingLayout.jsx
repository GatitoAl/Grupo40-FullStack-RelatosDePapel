import { Outlet } from 'react-router-dom'
import CartPanel from '@/components/cart/CartPanel.jsx'

function ShoppingLayout() {
  return (
    <div className="shopping-layout">
      <div className="shopping-layout__content">
        <Outlet />
      </div>
      <CartPanel />
    </div>
  )
}

export default ShoppingLayout
