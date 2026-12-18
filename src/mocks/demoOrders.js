import { mockUser } from '@/mocks/account.js'
import books from '@/mocks/books.js'

const demoOrderDates = [
  '2026-12-12T10:20:00.000Z',
  '2026-11-28T15:45:00.000Z',
  '2026-11-02T09:10:00.000Z',
  '2026-10-17T13:30:00.000Z',
  '2026-09-11T11:05:00.000Z',
  '2026-08-03T16:25:00.000Z',
  '2026-07-14T08:40:00.000Z',
]

const demoOrders = demoOrderDates.map((date, index) => {
  const book = books[index]
  const quantity = index % 2 + 1
  const items = [{
    id: book.id,
    title: book.title,
    author: book.author,
    price: book.price,
    quantity,
    coverId: book.coverId,
    coverTone: book.coverTone,
  }]

  return {
    id: `RDP-DEMO-${String(demoOrderDates.length - index).padStart(4, '0')}`,
    userId: mockUser.id,
    date,
    status: 'paid',
    items,
    itemCount: quantity,
    total: book.price * quantity,
  }
})

export default demoOrders
