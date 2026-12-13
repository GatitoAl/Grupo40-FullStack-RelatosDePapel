function BookCover({ book, size = 'regular' }) {
  return (
    <div
      className={`book-cover book-cover--${book.coverTone} book-cover--${size}`}
      aria-hidden="true"
    >
      <span>{book.title}</span>
      <small>{book.author}</small>
    </div>
  )
}

export default BookCover
