import { useTranslation } from 'react-i18next'

function Pagination({
  page,
  totalPages,
  disabled = false,
  onPageChange,
  translationNamespace = 'books',
}) {
  const { t } = useTranslation()
  const maxVisiblePages = 5
  const start = Math.max(
    1,
    Math.min(
      page - Math.floor(maxVisiblePages / 2),
      totalPages - maxVisiblePages + 1,
    ),
  )
  const end = Math.min(totalPages, start + maxVisiblePages - 1)
  const pages = Array.from({ length: end - start + 1 }, (_, index) => start + index)

  if (totalPages <= 1) return null

  return (
    <nav className="catalog-pagination" aria-label={t(`${translationNamespace}.pagination`)}>
      <button
        type="button"
        className="button"
        aria-label={t(`${translationNamespace}.firstPage`)}
        disabled={disabled || page === 1}
        onClick={() => onPageChange(1)}
      >
        {t(`${translationNamespace}.firstPage`)}
      </button>
      <button
        type="button"
        className="button"
        aria-label={t(`${translationNamespace}.previousPage`)}
        disabled={disabled || page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        {t(`${translationNamespace}.previousPage`)}
      </button>
      {start > 1 && <span aria-hidden="true">…</span>}
      {pages.map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          className="button"
          aria-label={t(`${translationNamespace}.goToPage`, { page: pageNumber })}
          aria-current={pageNumber === page ? 'page' : undefined}
          disabled={disabled}
          onClick={() => onPageChange(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}
      {end < totalPages && <span aria-hidden="true">…</span>}
      <button
        type="button"
        className="button"
        aria-label={t(`${translationNamespace}.nextPage`)}
        disabled={disabled || page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        {t(`${translationNamespace}.nextPage`)}
      </button>
      <button
        type="button"
        className="button"
        aria-label={t(`${translationNamespace}.lastPage`)}
        disabled={disabled || page === totalPages}
        onClick={() => onPageChange(totalPages)}
      >
        {t(`${translationNamespace}.lastPage`)}
      </button>
    </nav>
  )
}

export default Pagination
