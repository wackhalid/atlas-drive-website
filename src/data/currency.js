// Edit exchange rates here. 1 MAD = X units of the currency.
export const exchangeRates = {
  MAD: 1,
  EUR: 0.092,
  USD: 0.100,
}

export const currencySymbols = { MAD: 'MAD', EUR: 'EUR', USD: 'USD' }

export function formatPrice(amountMAD, currency = 'MAD') {
  const madAmount = Number(amountMAD)
  const selectedCurrency = exchangeRates[currency] ? currency : 'MAD'
  const convertedAmount = Math.round(madAmount * exchangeRates[selectedCurrency])
  return {
    amountMAD: madAmount,
    currency: selectedCurrency,
    mad: `${madAmount} MAD`,
    converted: selectedCurrency === 'MAD' ? '' : `≈ ${convertedAmount} ${selectedCurrency}`,
    whatsapp: selectedCurrency === 'MAD' ? `${madAmount} MAD` : `≈ ${convertedAmount} ${selectedCurrency} (${madAmount} MAD)`,
  }
}
