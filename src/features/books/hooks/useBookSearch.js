import { useMemo } from 'react'
import normalizeText from '@/utils/normalizeText.js'

function useBookSearch(books, query, includeAuthor = false) {
  return useMemo(() => {
    const normalizedQuery = normalizeText(query)

    if (!normalizedQuery) return books

    return books.filter((book) => {
      const searchableText = includeAuthor ? `${book.title} ${book.author ?? ''}` : book.title
      return normalizeText(searchableText).includes(normalizedQuery)
    })
  }, [books, includeAuthor, query])
}

export default useBookSearch
