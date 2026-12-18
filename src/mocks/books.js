import catalog from '@/mocks/books.json'
import normalizeText from '@/utils/normalizeText.js'

const books = catalog.books
const booksById = new Map(books.map((book) => [book.id, book]))
const bookCategories = [...new Set(books.flatMap((book) => book.categories))].sort()
const MOCK_API_DELAY_MS = 100

export function getBookById(id) {
  return booksById.get(id)
}

function createAbortError() {
  const error = new Error('The request was aborted.')
  error.name = 'AbortError'
  return error
}

function waitForMockApi(signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(createAbortError())
      return
    }

    const timeoutId = setTimeout(() => {
      signal?.removeEventListener('abort', abortRequest)
      resolve()
    }, MOCK_API_DELAY_MS)

    function abortRequest() {
      clearTimeout(timeoutId)
      signal.removeEventListener('abort', abortRequest)
      reject(createAbortError())
    }

    signal?.addEventListener('abort', abortRequest, { once: true })
  })
}

export async function fetchBooks({
  page = 1,
  pageSize = 20,
  query = '',
  category = 'all',
  availableBookIds,
  signal,
} = {}) {
  if (!Number.isSafeInteger(page) || page < 1) {
    throw new RangeError('page must be a positive safe integer')
  }
  if (!Number.isSafeInteger(pageSize) || pageSize < 1) {
    throw new RangeError('pageSize must be a positive safe integer')
  }
  if (typeof query !== 'string') {
    throw new TypeError('query must be a string')
  }

  await waitForMockApi(signal)

  const normalizedQuery = normalizeText(query)
  const filteredBooks = books.filter((book) => {
    const matchesCategory = category === 'all' || book.categories.includes(category)
    const matchesQuery = !normalizedQuery || normalizeText(book.title).includes(normalizedQuery)
    const isAvailable = !availableBookIds || availableBookIds.has(book.id)
    return matchesCategory && matchesQuery && isAvailable
  })
  const total = filteredBooks.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * pageSize

  return {
    items: filteredBooks.slice(start, start + pageSize),
    total,
    page: currentPage,
    pageSize,
    totalPages,
  }
}

export { bookCategories }
export default books
