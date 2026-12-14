function BookCover({ book, size = 'regular' }) {
  return (
    <img
      className={`book-cover book-cover--${size}`}
      src={`/images/${book.id}.webp`}
      alt=""
      loading={size === 'large' ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export default BookCover
