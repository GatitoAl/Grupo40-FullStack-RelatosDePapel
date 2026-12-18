import { useTranslation } from 'react-i18next'
import { LANGUAGE_STORAGE_KEY } from '@/i18n'

function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  const changeLanguage = (language) => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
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
