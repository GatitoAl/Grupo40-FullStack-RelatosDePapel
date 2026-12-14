import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import CartPanel from '@/components/cart/CartPanel.jsx'
import useCart from '@/context/cart/useCart.js'

function ShoppingLayout() {
  const { isOpen, closeCart } = useCart()

  useEffect(() => () => closeCart(), [closeCart])

  return (
    <div className={isOpen ? 'shopping-layout shopping-layout--open' : 'shopping-layout'}>
      <div className="shopping-layout__content">
        <Outlet />
      </div>
      {isOpen && <CartPanel />}
    </div>
  )
}

export default ShoppingLayout
