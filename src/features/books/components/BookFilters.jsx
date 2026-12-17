import { useTranslation } from 'react-i18next'

function BookFilters({
  query,
  category,
  categories,
  onQueryChange,
  onCategoryChange,
}) {
  const { t } = useTranslation()

  return (
    <div className="catalog-filters">
      <label className="search-field">
        <span>{t('books.searchLabel')}</span>
        <div className="search-field__control">
          <span aria-hidden="true" className="search-icon" />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={t('books.searchPlaceholder')}
          />
        </div>
      </label>
      <label className="category-field">
        <span>{t('books.categoryLabel')}</span>
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">{t('books.allCategories')}</option>
          {categories.map((bookCategory) => (
            <option key={bookCategory} value={bookCategory}>
              {t(`books.categories.${bookCategory}`)}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default BookFilters
