import { useMemo } from 'react'
import normalizeText from '@/utils/normalizeText.js'

function useBookSearch(books, query) {
  return useMemo(() => {
    const normalizedQuery = normalizeText(query)

    if (!normalizedQuery) return books

    return books.filter((book) => normalizeText(book.title).includes(normalizedQuery))
  }, [books, query])
}

export default useBookSearch
