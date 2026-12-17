import { describe, expect, it } from 'vitest'
import { bookCategories, fetchBooks } from '@/mocks/books.js'

describe('mock books API', () => {
  it('returns a category-filtered page and available categories', async () => {
    const result = await fetchBooks({ page: 2, pageSize: 5, category: 'romance' })

    expect(result.page).toBe(2)
    expect(result.total).toBe(101)
    expect(result.items).toHaveLength(5)
    expect(result.items.every((book) => book.categories.includes('romance'))).toBe(true)
    expect(bookCategories).toContain('scienceFiction')
  })

  it('aborts an in-flight request when its signal is cancelled', async () => {
    const controller = new AbortController()
    const request = fetchBooks({ signal: controller.signal })

    controller.abort()

    await expect(request).rejects.toMatchObject({ name: 'AbortError' })
  })
})
