import { useTranslation } from 'react-i18next'

function CheckoutPage() {
  const { t } = useTranslation()

  return (
    <section className="page-card" aria-labelledby="checkout-title">
      <h1 id="checkout-title">{t('checkout.title')}</h1>
      <p>{t('checkout.placeholder')}</p>
    </section>
  )
}

export default CheckoutPage
