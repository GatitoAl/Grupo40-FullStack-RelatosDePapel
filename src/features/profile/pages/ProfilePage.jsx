import { useTranslation } from 'react-i18next'

function ProfilePage() {
  const { t } = useTranslation()

  return (
    <section className="page-card" aria-labelledby="profile-title">
      <h1 id="profile-title">{t('profile.title')}</h1>
      <p>{t('profile.placeholder')}</p>
    </section>
  )
}

export default ProfilePage
