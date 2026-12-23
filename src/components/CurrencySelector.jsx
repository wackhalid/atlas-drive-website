import { useCurrency } from '../context/CurrencyContext.jsx'
import { exchangeRates } from '../data/currency.js'

export default function CurrencySelector({ dark = false }) {
  const { currency, setCurrency } = useCurrency()
  return (
    <div className={`inline-flex items-center rounded-full border ${dark ? 'border-gold/40' : 'border-gold/30'} overflow-hidden`} role="group" aria-label="Currency">
      {Object.keys(exchangeRates).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setCurrency(code)}
          className={`px-2.5 py-1 text-[11px] tracking-wider ${currency === code ? 'bg-gold text-ink' : dark ? 'text-sand/70 hover:text-gold' : 'text-ink/60 hover:text-gold-dark'}`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
