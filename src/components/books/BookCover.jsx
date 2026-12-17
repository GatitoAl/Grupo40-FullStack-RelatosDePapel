function BookCover({ book, size = 'regular' }) {
  const coverId = book.coverId ?? book.id

  return (
    <img
      className={`book-cover book-cover--${size}`}
      src={`/images/${coverId}.webp`}
      alt=""
      loading={size === 'large' ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export default BookCover
