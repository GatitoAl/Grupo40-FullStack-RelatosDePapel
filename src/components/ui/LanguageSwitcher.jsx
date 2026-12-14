import { useTranslation } from 'react-i18next'

function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  const changeLanguage = (language) => {
    void i18n.changeLanguage(language)
  }

  return (
    <div className="language-switcher" role="group" aria-label={t('language.label')}>
      <button
        type="button"
        className={i18n.resolvedLanguage === 'es' ? 'is-active' : ''}
        onClick={() => changeLanguage('es')}
        aria-pressed={i18n.resolvedLanguage === 'es'}
      >
        ES
      </button>
      <button
        type="button"
        className={i18n.resolvedLanguage === 'en' ? 'is-active' : ''}
        onClick={() => changeLanguage('en')}
        aria-pressed={i18n.resolvedLanguage === 'en'}
      >
        EN
      </button>
    </div>
  )
}

export default LanguageSwitcher
