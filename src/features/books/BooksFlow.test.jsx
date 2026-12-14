import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AppRouter from '@/app/router/AppRouter.jsx'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'

function renderWithCart(initialEntry = '/books') {
  return render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider initialUser={null}>
        <CartProvider initialItems={[]}><AppRouter /></CartProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('flujo de catálogo y carrito', () => {
  it('filtra únicamente por el título del libro', async () => {
    const user = userEvent.setup()
    renderWithCart()

    await user.type(screen.getByRole('searchbox', { name: /buscar por título/i }), 'principito')

    expect(screen.getByRole('heading', { name: 'El principito' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Cien años de soledad' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /añadir al carrito/i })).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox'))
    await user.type(screen.getByRole('searchbox'), 'García Márquez')
    expect(screen.getByRole('heading', { name: /no encontramos ese título/i })).toBeInTheDocument()
  })

  it('añade desde el detalle y actualiza el carrito compartido', async () => {
    const user = userEvent.setup()
    renderWithCart()

    await user.click(screen.getByRole('link', { name: 'Ver detalle de Cien años de soledad' }))
    await user.click(screen.getByRole('button', { name: /añadir al carrito/i }))

    let cart = screen.getByLabelText('Carrito compartido')
    expect(within(cart).getByText('Cien años de soledad')).toBeInTheDocument()
    expect(within(cart).getByLabelText('1 artículo en el carrito')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /volver al catálogo/i }))
    cart = screen.getByLabelText('Carrito compartido')
    expect(within(cart).getAllByText(/19,90\s?€/)).toHaveLength(2)
    await user.click(within(cart).getByRole('button', { name: /eliminar/i }))

    expect(within(cart).getByText(/todavía no has añadido libros/i)).toBeInTheDocument()
  })

  it('abre el panel desde la cabecera y devuelve el foco al pulsar Escape', async () => {
    const user = userEvent.setup()
    renderWithCart()
    const trigger = screen.getByRole('button', { name: 'Carrito, 0 artículos' })

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Cerrar carrito' })).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(screen.queryByLabelText('Carrito compartido')).not.toBeInTheDocument()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveFocus()
  })
})
