import { describe, expect, it } from 'vitest'
import books, { bookCategories, fetchBooks } from '@/mocks/books.js'

describe('mock books API', () => {
  it('provides Spanish and English descriptions for every book', () => {
    expect(books).toHaveLength(500)
    expect(books.every((book) =>
      ['es', 'en'].every((language) => book.description?.[language]?.trim().length > 0),
    )).toBe(true)
  })

  it('returns a category-filtered page and available categories', async () => {
    const result = await fetchBooks({ page: 2, pageSize: 5, category: 'romance' })

    expect(result.page).toBe(2)
    expect(result.total).toBe(101)
    expect(result.items).toHaveLength(5)
    expect(result.items.every((book) => book.categories.includes('romance'))).toBe(true)
    expect(bookCategories).toContain('scienceFiction')
  })

  it('excludes unavailable books before calculating pagination', async () => {
    const availableBookIds = new Set([books[1].id, books[2].id])
    const result = await fetchBooks({ pageSize: 1, availableBookIds })

    expect(result.total).toBe(2)
    expect(result.totalPages).toBe(2)
    expect(result.items).toEqual([books[1]])
  })

  it('aborts an in-flight request when its signal is cancelled', async () => {
    const controller = new AbortController()
    const request = fetchBooks({ signal: controller.signal })

    controller.abort()

    await expect(request).rejects.toMatchObject({ name: 'AbortError' })
  })
})
