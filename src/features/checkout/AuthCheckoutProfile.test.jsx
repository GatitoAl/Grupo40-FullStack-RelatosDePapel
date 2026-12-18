import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AppRouter from '@/app/router/AppRouter.jsx'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'
import InventoryProvider from '@/context/inventory/InventoryProvider.jsx'
import initialInventory from '@/context/inventory/initialInventory.js'
import OrdersProvider from '@/context/orders/OrdersProvider.jsx'
import { mockUser } from '@/mocks/account.js'
import books from '@/mocks/books.js'

const cartItem = {
  id: 'el-principito',
  title: 'El principito',
  author: 'Antoine de Saint-Exupéry',
  price: 11.9,
  coverTone: 'gold',
  quantity: 1,
}

const userWithoutOrders = { ...mockUser, id: 'reader-without-orders' }

function renderFlow(path, { user = null, items = [] } = {}) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider initialUser={user}>
        <OrdersProvider>
          <InventoryProvider initialStock={initialInventory}>
            <CartProvider initialItems={items}>
              <AppRouter />
            </CartProvider>
          </InventoryProvider>
        </OrdersProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('acceso, checkout y perfil', () => {
  beforeEach(() => {
    window.localStorage.removeItem(`relatos-de-papel-orders:${mockUser.id}`)
    window.localStorage.removeItem(`relatos-de-papel-orders:${userWithoutOrders.id}`)
  })

  it('inicia una sesión simulada y navega siempre al perfil', async () => {
    const interaction = userEvent.setup()
    renderFlow('/login')

    await interaction.click(screen.getByRole('button', { name: /entrar a mi perfil/i }))

    expect(await screen.findByRole('heading', { name: /hola, lucía herrera/i })).toBeInTheDocument()
  })

  it('inicializa la cuenta demo con siete pedidos y muestra primero los cinco más recientes', async () => {
    const interaction = userEvent.setup()
    renderFlow('/profile', { user: mockUser })

    expect(await screen.findByText('7 pedidos')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'RDP-DEMO-0007' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'RDP-DEMO-0003' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'RDP-DEMO-0002' })).not.toBeInTheDocument()
    expect(screen.getByText('Mostrando 1–5 de 7')).toBeInTheDocument()

    await interaction.click(screen.getByRole('button', { name: 'Página 2' }))
    expect(screen.getByRole('heading', { name: 'RDP-DEMO-0002' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'RDP-DEMO-0001' })).toBeInTheDocument()
  })

  it('completa y ordena los pedidos demo al cargar un historial local existente', () => {
    window.localStorage.setItem(
      `relatos-de-papel-orders:${mockUser.id}`,
      JSON.stringify([
        { id: 'RDP-OLDER', userId: mockUser.id, date: '2026-01-01T00:00:00.000Z', status: 'paid', items: [], itemCount: 0, total: 0 },
        { id: 'RDP-NEWER', userId: mockUser.id, date: '2026-12-13T00:00:00.000Z', status: 'paid', items: [], itemCount: 0, total: 0 },
      ]),
    )
    renderFlow('/profile', { user: mockUser })

    const visibleOrderIds = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
    expect(screen.getByText('9 pedidos')).toBeInTheDocument()
    expect(visibleOrderIds).toEqual([
      'RDP-NEWER',
      'RDP-DEMO-0007',
      'RDP-DEMO-0006',
      'RDP-DEMO-0005',
      'RDP-DEMO-0004',
    ])
  })

  it('muestra un estado vacío para una cuenta sin compras', () => {
    renderFlow('/profile', { user: userWithoutOrders })

    expect(screen.getByRole('heading', { name: /aún no tienes pedidos/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /explorar catálogo/i })).toHaveAttribute('href', '/books')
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

  it('guarda una compra real y permite consultar todos sus artículos', async () => {
    const interaction = userEvent.setup()
    vi.spyOn(window, 'alert').mockImplementation(() => {})
    const purchasedItems = [
      cartItem,
      {
        id: '1984',
        title: '1984',
        author: 'George Orwell',
        price: 14.25,
        quantity: 2,
      },
    ]
    renderFlow('/checkout', { user: mockUser, items: purchasedItems })

    await interaction.click(screen.getByRole('button', { name: /pagar 40,40/i }))
    const savedOrders = JSON.parse(
      window.localStorage.getItem(`relatos-de-papel-orders:${mockUser.id}`),
    )
    expect(savedOrders).toHaveLength(8)
    expect(savedOrders[0].id).toMatch(/^RDP-/)
    expect(savedOrders[1].id).toBe('RDP-DEMO-0007')
    expect(savedOrders[0].itemCount).toBe(3)
    expect(savedOrders[0].total).toBe(40.4)
    expect(savedOrders[0].items).toHaveLength(2)
    expect(savedOrders[0].items[0]).toMatchObject({
      id: 'el-principito',
      title: 'El principito',
      quantity: 1,
      price: 11.9,
    })
    await interaction.click(screen.getByRole('link', { name: 'Mi perfil' }))
    await interaction.type(screen.getByRole('searchbox', { name: 'Buscar en mis pedidos' }), 'El principito')
    await interaction.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por estado' }), 'paid')

    expect(screen.getByText('2 pedidos')).toBeInTheDocument()
    await interaction.click(screen.getByRole('link', { name: `Ver detalle del pedido ${savedOrders[0].id}` }))

    expect(screen.getByRole('heading', { name: /RDP-/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'El principito' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '1984' })).toBeInTheDocument()
    expect(screen.getByText('Cantidad: 1')).toBeInTheDocument()
    expect(screen.getByText('Cantidad: 2')).toBeInTheDocument()
    expect(screen.getAllByText(/11,90/)).toHaveLength(2)
    await interaction.click(screen.getByRole('link', { name: 'El principito' }))
    expect(await screen.findByRole('heading', { name: 'El principito' })).toBeInTheDocument()
    await interaction.click(screen.getByRole('link', { name: /volver al detalle del pedido/i }))
    expect(await screen.findByRole('heading', { name: /RDP-/i })).toBeInTheDocument()
    await interaction.click(screen.getByRole('link', { name: /volver a mis pedidos/i }))
    expect(screen.getByRole('searchbox', { name: 'Buscar en mis pedidos' })).toHaveValue('El principito')
  })

  it('busca, filtra y pagina los libros de un pedido', async () => {
    const interaction = userEvent.setup()
    const orderItems = books.slice(0, 6).map((book) => ({ ...book, quantity: 1 }))
    const order = {
      id: 'RDP-ORDER-DETAIL-TEST',
      userId: mockUser.id,
      date: '2026-12-17T12:00:00.000Z',
      status: 'paid',
      items: orderItems,
      itemCount: orderItems.length,
      total: orderItems.reduce((sum, item) => sum + item.price, 0),
    }
    window.localStorage.setItem(
      `relatos-de-papel-orders:${mockUser.id}`,
      JSON.stringify([order]),
    )
    renderFlow(`/profile/orders/${order.id}`, { user: mockUser })

    expect(await screen.findByRole('heading', { name: orderItems[0].title })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: orderItems[5].title })).not.toBeInTheDocument()
    await interaction.click(screen.getByRole('button', { name: 'Página 2' }))
    expect(screen.getByRole('heading', { name: orderItems[5].title })).toBeInTheDocument()

    await interaction.click(screen.getByRole('link', { name: orderItems[5].title, exact: true }))
    await interaction.click(await screen.findByRole('link', { name: /volver al detalle del pedido/i }))
    expect(screen.getByRole('heading', { name: orderItems[5].title })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page')

    const search = screen.getByRole('searchbox', { name: 'Buscar libros de este pedido' })
    await interaction.type(search, orderItems[5].title)
    expect(screen.getByRole('heading', { name: orderItems[5].title })).toBeInTheDocument()
    expect(screen.getByText(/1 libro en este pedido/)).toBeInTheDocument()

    await interaction.clear(search)
    await interaction.type(search, orderItems[5].author)
    expect(screen.getByRole('heading', { name: orderItems[5].title })).toBeInTheDocument()
    await interaction.clear(search)

    const category = screen.getByRole('combobox', { name: 'Filtrar por categoría' })
    await interaction.selectOptions(category, orderItems[0].categories[0])
    expect(category).toHaveValue(orderItems[0].categories[0])
    expect(screen.getByRole('heading', { name: orderItems[0].title })).toBeInTheDocument()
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
          <OrdersProvider>
            <InventoryProvider initialStock={{ ...initialInventory, 'el-principito': 0 }}>
              <CartProvider initialItems={[cartItem]}>
                <AppRouter />
              </CartProvider>
            </InventoryProvider>
          </OrdersProvider>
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
