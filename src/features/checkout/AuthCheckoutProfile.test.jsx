import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AppRouter from '@/app/router/AppRouter.jsx'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'
import InventoryProvider from '@/context/inventory/InventoryProvider.jsx'
import initialInventory from '@/context/inventory/initialInventory.js'
import { mockUser } from '@/mocks/account.js'

const cartItem = {
  id: 'el-principito',
  title: 'El principito',
  author: 'Antoine de Saint-Exupéry',
  price: 11.9,
  coverTone: 'gold',
  quantity: 1,
}

function renderFlow(path, { user = null, items = [] } = {}) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider initialUser={user}>
        <InventoryProvider initialStock={initialInventory}>
          <CartProvider initialItems={items}>
            <AppRouter />
          </CartProvider>
        </InventoryProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('acceso, checkout y perfil', () => {
  it('inicia una sesión simulada y navega siempre al perfil', async () => {
    const interaction = userEvent.setup()
    renderFlow('/login')

    await interaction.click(screen.getByRole('button', { name: /entrar a mi perfil/i }))

    expect(screen.getByRole('heading', { name: /hola, lucía herrera/i })).toBeInTheDocument()
  })

  it('muestra únicamente los cinco pedidos más recientes', () => {
    renderFlow('/profile', { user: mockUser })

    expect(screen.getAllByTestId('order-card')).toHaveLength(5)
    expect(screen.getByText('RDP-1058')).toBeInTheDocument()
    expect(screen.queryByText('RDP-0995')).not.toBeInTheDocument()
  })

  it('cierra la sesión desde el perfil y vuelve a Inicio', async () => {
    const interaction = userEvent.setup()
    renderFlow('/profile', { user: mockUser })

    await interaction.click(screen.getByRole('button', { name: 'Cerrar sesión' }))

    expect(screen.getByRole('heading', { name: /cada libro es el comienzo/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toBeInTheDocument()
  })

  it('alerta, vacía el carrito y vuelve al catálogo al pagar', async () => {
    const interaction = userEvent.setup()
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {
      expect(screen.getByText('El principito')).toBeInTheDocument()
    })
    renderFlow('/checkout', { user: mockUser, items: [cartItem] })

    await interaction.click(screen.getByRole('button', { name: /pagar 11,90/i }))

    expect(alertSpy).toHaveBeenCalledOnce()
    expect(JSON.parse(window.localStorage.getItem('relatos-de-papel-inventory'))['el-principito'])
      .toBe(initialInventory['el-principito'] - 1)
    expect(screen.getByRole('heading', { name: /catálogo de libros/i })).toBeInTheDocument()
    await interaction.click(screen.getByRole('button', { name: 'Carrito, 0 artículos' }))
    expect(screen.getByText(/todavía no has añadido libros/i)).toBeInTheDocument()
  })

  it('no confirma una compra si el stock ya no alcanza', async () => {
    const interaction = userEvent.setup()
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
    render(
      <MemoryRouter
        initialEntries={['/checkout']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AuthProvider initialUser={mockUser}>
          <InventoryProvider initialStock={{ ...initialInventory, 'el-principito': 0 }}>
            <CartProvider initialItems={[cartItem]}>
              <AppRouter />
            </CartProvider>
          </InventoryProvider>
        </AuthProvider>
      </MemoryRouter>,
    )

    await interaction.click(screen.getByRole('button', { name: /pagar 11,90/i }))

    expect(alertSpy).not.toHaveBeenCalled()
    expect(await screen.findByRole('alert')).toHaveTextContent(/stock|existencias/i)
    expect(screen.getByRole('heading', { name: /finalizar compra/i })).toBeInTheDocument()
  })

  it('cambia a inglés sin perder ruta, sesión ni carrito', async () => {
    const interaction = userEvent.setup()
    renderFlow('/books', { user: mockUser, items: [cartItem] })

    await interaction.click(screen.getByRole('button', { name: 'EN' }))

    expect(screen.getByRole('heading', { name: /book catalog/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /log out/i })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
    await interaction.click(screen.getByRole('button', { name: 'Cart, 1 item' }))
    const cart = screen.getByLabelText('Shared cart')
    expect(within(cart).getByText('El principito')).toBeInTheDocument()

    await interaction.click(within(cart).getByRole('link', { name: 'Continue to checkout' }))
    expect(screen.getByRole('heading', { name: 'Simulated payment' })).toBeInTheDocument()
    expect(screen.getByText('Quantity: 1')).toBeInTheDocument()
  })
})
