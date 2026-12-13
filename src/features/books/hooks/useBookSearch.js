import { useMemo } from 'react'

function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .trim()
}

function useBookSearch(books, query) {
  return useMemo(() => {
    const normalizedQuery = normalize(query)

    if (!normalizedQuery) return books

    return books.filter((book) => normalize(book.title).includes(normalizedQuery))
  }, [books, query])
}

export default useBookSearch
