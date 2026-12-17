import { useTranslation } from 'react-i18next'

function SearchFilters({
  query,
  category,
  categories,
  onQueryChange,
  onCategoryChange,
  translationNamespace = 'books',
  categoriesNamespace = `${translationNamespace}.categories`,
}) {
  const { t } = useTranslation()

  return (
    <div className="catalog-filters">
      <label className="search-field">
        <span>{t(`${translationNamespace}.searchLabel`)}</span>
        <div className="search-field__control">
          <span aria-hidden="true" className="search-icon" />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={t(`${translationNamespace}.searchPlaceholder`)}
          />
        </div>
      </label>
      <label className="category-field">
        <span>{t(`${translationNamespace}.categoryLabel`)}</span>
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">{t(`${translationNamespace}.allCategories`)}</option>
          {categories.map((filterCategory) => (
            <option key={filterCategory} value={filterCategory}>
              {t(`${categoriesNamespace}.${filterCategory}`)}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default SearchFilters
