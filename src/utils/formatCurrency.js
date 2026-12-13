export function formatCurrency(value, language = 'es') {
  return new Intl.NumberFormat(language === 'en' ? 'en-IE' : 'es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(value)
}
