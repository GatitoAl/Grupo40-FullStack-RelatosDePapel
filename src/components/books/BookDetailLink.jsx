import { Link, useLocation } from 'react-router-dom'

function BookDetailLink({ book, children, className, ...linkProps }) {
  const location = useLocation()

  return (
    <Link
      {...linkProps}
      className={className}
      to={`/books/${book.id}`}
      state={{
        returnTo: `${location.pathname}${location.search}`,
        returnState: location.state,
      }}
    >
      {children}
    </Link>
  )
}

export default BookDetailLink
