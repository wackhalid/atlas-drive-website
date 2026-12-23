import { createContext, useContext, useEffect, useState } from 'react'
import { exchangeRates, formatPrice as formatCurrencyPrice } from '../data/currency.js'

const STORAGE_KEY = 'atlas-drive-currency'
const DEFAULT_CURRENCY = 'MAD'
const CurrencyContext = createContext(null)

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(DEFAULT_CURRENCY)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored && exchangeRates[stored]) setCurrency(stored)
    } catch { /* storage unavailable — keep default */ }
  }, [])

  const changeCurrency = (next) => {
    if (!exchangeRates[next]) return
    setCurrency(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch { /* storage unavailable — ignore */ }
  }

  const formatPrice = (amountMAD) => formatCurrencyPrice(amountMAD, currency)

  return <CurrencyContext.Provider value={{ currency, setCurrency: changeCurrency, formatPrice }}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
