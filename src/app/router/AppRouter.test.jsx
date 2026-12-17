import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AppRouter from '@/app/router/AppRouter.jsx'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'
import InventoryProvider from '@/context/inventory/InventoryProvider.jsx'
import initialInventory from '@/context/inventory/initialInventory.js'
import OrdersProvider from '@/context/orders/OrdersProvider.jsx'

function renderRoute(path, initialUser = null) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider initialUser={initialUser}>
        <OrdersProvider>
          <InventoryProvider initialStock={initialInventory}>
            <CartProvider initialItems={[]}>
              <AppRouter />
            </CartProvider>
          </InventoryProvider>
        </OrdersProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('AppRouter', () => {
  it('muestra la landing en la ruta raíz', () => {
    renderRoute('/')

    expect(
      screen.getByRole('heading', {
        name: /cada libro es el comienzo de una nueva historia/i,
      }),
    ).toBeInTheDocument()
  })

  it('redirige checkout anónimo a login', () => {
    renderRoute('/checkout')

    expect(
      screen.getByRole('heading', { name: /iniciar sesión/i }),
    ).toBeInTheDocument()
  })

  it('permite checkout cuando existe una sesión simulada', () => {
    renderRoute('/checkout', { id: 'user-1', name: 'Lectora de prueba' })

    expect(
      screen.getByRole('heading', { name: /finalizar compra/i }),
    ).toBeInTheDocument()
  })
})
