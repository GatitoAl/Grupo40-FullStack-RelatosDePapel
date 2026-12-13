import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import BooksPage from '@/features/books/pages/BooksPage.jsx'
import BookDetailPage from '@/features/books/pages/BookDetailPage.jsx'
import CartPanel from '@/components/cart/CartPanel.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'

function renderWithCart(children, initialEntry = '/books') {
  return render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <CartProvider initialItems={[]}>{children}</CartProvider>
    </MemoryRouter>,
  )
}

describe('flujo de catálogo y carrito', () => {
  it('filtra únicamente por el título del libro', async () => {
    const user = userEvent.setup()
    renderWithCart(<BooksPage />)

    await user.type(screen.getByRole('searchbox', { name: /buscar por título/i }), 'principito')

    expect(screen.getByRole('heading', { name: 'El principito' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Cien años de soledad' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /añadir al carrito/i })).not.toBeInTheDocument()
  })

  it('añade desde el detalle y actualiza el carrito compartido', async () => {
    const user = userEvent.setup()
    renderWithCart(
      <div>
        <Routes>
          <Route path="/books/:id" element={<BookDetailPage />} />
        </Routes>
        <CartPanel />
      </div>,
      '/books/cien-anos-de-soledad',
    )

    await user.click(screen.getByRole('button', { name: /añadir al carrito/i }))

    const cart = screen.getByLabelText('Carrito compartido')
    expect(within(cart).getByText('Cien años de soledad')).toBeInTheDocument()
    expect(within(cart).getByLabelText('1 artículo en el carrito')).toBeInTheDocument()

    await user.click(within(cart).getByRole('button', { name: /eliminar/i }))

    expect(within(cart).getByText(/todavía no has añadido libros/i)).toBeInTheDocument()
  })
})
