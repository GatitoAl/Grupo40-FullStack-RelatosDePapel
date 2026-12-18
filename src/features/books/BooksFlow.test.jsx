import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AppRouter from '@/app/router/AppRouter.jsx'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'
import InventoryProvider from '@/context/inventory/InventoryProvider.jsx'
import initialInventory from '@/context/inventory/initialInventory.js'
import books from '@/mocks/books.js'

function renderWithCart(initialEntry = '/books', initialStock = initialInventory, initialItems = []) {
  return render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider initialUser={null}>
        <InventoryProvider initialStock={initialStock}>
          <CartProvider initialItems={initialItems}><AppRouter /></CartProvider>
        </InventoryProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('flujo de catálogo y carrito', () => {
  it('incluye 500 libros publicados con títulos e identificadores únicos', () => {
    expect(books).toHaveLength(500)
    expect(new Set(books.map((book) => book.id)).size).toBe(books.length)
    expect(new Set(books.map((book) => book.title)).size).toBe(books.length)
    expect(books.filter((book) => book.sourceId.startsWith('/works/'))).toHaveLength(492)
  })

  it('filtra únicamente por el título del libro', async () => {
    const user = userEvent.setup()
    renderWithCart()

    await user.type(screen.getByRole('searchbox', { name: /buscar por título/i }), 'principito')

    expect(await screen.findByRole('heading', { name: 'El principito' })).toBeInTheDocument()
    expect(await screen.findByText('1 libro encontrado · Mostrando 1–1 de 1')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Cien años de soledad' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /añadir al carrito/i })).not.toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox'))
    await user.type(screen.getByRole('searchbox'), 'García Márquez')
    expect(await screen.findByRole('heading', { name: /no encontramos ese título/i })).toBeInTheDocument()
  })

  it('restaura la página desde la URL y limita páginas fuera de rango', async () => {
    const view = renderWithCart('/books?page=2')

    expect(await screen.findByRole('heading', { name: books[20].title })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page')

    view.unmount()
    renderWithCart('/books?page=999')

    expect(await screen.findByText('500 libros encontrados · Mostrando 481–500 de 500')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Página 25' })).toHaveAttribute('aria-current', 'page')
  })

  it('no muestra libros agotados en el catálogo ni los cuenta en los resultados', async () => {
    renderWithCart('/books', { ...initialInventory, [books[0].id]: 0 })

    expect(await screen.findByRole('heading', { name: books[1].title })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: books[0].title })).not.toBeInTheDocument()
    expect(screen.getByText('499 libros encontrados · Mostrando 1–20 de 499')).toBeInTheDocument()
  })

  it('conserva búsqueda y página al volver del detalle de un libro', async () => {
    const user = userEvent.setup()
    const pageBook = books[180]
    renderWithCart('/books?page=10')

    expect(await screen.findByRole('heading', { name: pageBook.title })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: `Ver detalle de ${pageBook.title}` }))
    await user.click(screen.getByRole('link', { name: /volver al catálogo/i }))

    expect(await screen.findByRole('heading', { name: pageBook.title })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Página 10' })).toHaveAttribute('aria-current', 'page')
  })

  it('permite abrir y volver de un libro directamente desde el carrito', async () => {
    const user = userEvent.setup()
    const pageBook = books[180]
    renderWithCart('/books?page=10', initialInventory, [{ ...pageBook, quantity: 1 }])

    await screen.findByRole('heading', { name: pageBook.title })
    await user.click(screen.getByRole('button', { name: 'Carrito, 1 artículo' }))
    const cart = screen.getByLabelText('Carrito compartido')
    await user.click(within(cart).getByRole('link', { name: `Ver detalle de ${pageBook.title}` }))
    expect(await screen.findByRole('heading', { name: pageBook.title })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /volver al catálogo/i }))

    expect(await screen.findByRole('button', { name: 'Página 10' })).toHaveAttribute('aria-current', 'page')
  })

  it('navega por páginas, respeta sus límites y reinicia al buscar', async () => {
    const user = userEvent.setup()
    renderWithCart()

    expect(await screen.findByRole('heading', { name: books[0].title })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(20)
    expect(screen.getByText('500 libros encontrados · Mostrando 1–20 de 500')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Primera página' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Página 1' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getAllByRole('button', { name: /^Página \d+$/ })).toHaveLength(5)

    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(await screen.findByRole('heading', { name: books[20].title })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page')

    await user.click(screen.getByRole('button', { name: 'Última página' }))
    expect(await screen.findByText('500 libros encontrados · Mostrando 481–500 de 500')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Página 25' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeDisabled()
    expect(screen.getAllByRole('button', { name: /^Página \d+$/ })).toHaveLength(5)

    const search = screen.getByRole('searchbox')
    await user.type(search, 'El principito')
    expect(await screen.findByRole('heading', { name: 'El principito' })).toBeInTheDocument()
    expect(await screen.findByText('1 libro encontrado · Mostrando 1–1 de 1')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Paginación del catálogo' })).not.toBeInTheDocument()

    await user.clear(search)
    expect(await screen.findByRole('heading', { name: books[0].title })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(20)
    expect(screen.getByRole('button', { name: 'Página 1' })).toHaveAttribute('aria-current', 'page')
  })

  it('filtra por categorías y las presenta traducidas', async () => {
    const user = userEvent.setup()
    renderWithCart()

    const category = screen.getByRole('combobox', { name: 'Filtrar por categoría' })
    await user.selectOptions(category, 'romance')

    expect(await screen.findByRole('heading', { name: 'Orgullo y prejuicio' })).toBeInTheDocument()
    expect(screen.getByText(/libros encontrados · Mostrando 1–20 de 101/)).toBeInTheDocument()

    await user.selectOptions(category, 'all')
    expect(await screen.findByRole('heading', { name: 'Cien años de soledad' })).toBeInTheDocument()
  })

  it('carga la descripción bilingüe en el detalle del libro', async () => {
    const book = books.find((item) => item.sourceId !== 'seed-record')
    renderWithCart(`/books/${book.id}`)

    expect(await screen.findByText(book.description.es)).toBeInTheDocument()
  })

  it('impide añadir al carrito más unidades que el stock disponible', async () => {
    const user = userEvent.setup()
    renderWithCart('/books/el-principito')

    expect(await screen.findByText('8 ejemplares disponibles')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /añadir al carrito/i }))

    const increaseButton = await screen.findByRole('button', { name: 'Aumentar cantidad de El principito' })
    for (let quantity = 1; quantity < 8; quantity += 1) {
      await user.click(increaseButton)
    }

    expect(increaseButton).toBeDisabled()
    expect(screen.getAllByText('8 ejemplares disponibles')).toHaveLength(2)
    expect(screen.getByLabelText('8 artículos en el carrito')).toBeInTheDocument()
  })

  it('permite elegir la cantidad antes de añadir al carrito', async () => {
    const user = userEvent.setup()
    renderWithCart('/books/el-principito')

    const quantity = await screen.findByRole('textbox', { name: 'Cantidad' })
    await user.clear(quantity)
    await user.type(quantity, '5')
    await user.click(screen.getByRole('button', { name: /añadir al carrito/i }))

    expect(screen.getByLabelText('5 artículos en el carrito')).toBeInTheDocument()
    await user.clear(quantity)
    await user.type(quantity, '2')
    await user.click(screen.getByRole('button', { name: /añadir al carrito/i }))

    const cart = screen.getByLabelText('Carrito compartido')
    expect(screen.getByLabelText('7 artículos en el carrito')).toBeInTheDocument()
    expect(within(cart).getByRole('group', { name: 'Cantidad de El principito' }))
      .toHaveTextContent('7')
  })

  it('solo acepta dígitos y limita la cantidad al stock disponible', async () => {
    renderWithCart('/books/el-principito')

    const quantity = await screen.findByRole('textbox', { name: 'Cantidad' })
    fireEvent.change(quantity, { target: { value: '5+-' } })
    expect(quantity).toHaveValue('5')

    fireEvent.change(quantity, { target: { value: '99' } })
    expect(quantity).toHaveValue('8')
    expect(screen.getByRole('alert')).toHaveTextContent('El máximo disponible es 8 ejemplares.')
  })

  it('desactiva la compra cuando el libro está agotado', async () => {
    renderWithCart('/books/el-principito', { ...initialInventory, 'el-principito': 0 })

    expect(await screen.findByText('Agotado')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /añadir al carrito/i })).toBeDisabled()
  })

  it('añade desde el detalle y actualiza el carrito compartido', async () => {
    const user = userEvent.setup()
    renderWithCart()

    await user.click(await screen.findByRole('link', { name: 'Ver detalle de Cien años de soledad' }))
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
