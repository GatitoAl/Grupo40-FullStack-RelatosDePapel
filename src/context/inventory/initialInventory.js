import books from '@/mocks/books.js'

const initialInventory = Object.fromEntries(
  books.map((book, index) => [book.id, 5 + ((index * 7) % 16)]),
)

export default initialInventory
