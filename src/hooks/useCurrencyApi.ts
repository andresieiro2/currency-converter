import { fetchCurrencies, fetchConversionRate } from '../services/currency'
import { useCurrency } from '../contexts/CurrencyContext'

export const useCurrencyApi = () => {
  const { setLoading } = useCurrency()

  const loadCurrencies = async () => {
    setLoading(true)
    try {
      const result = await fetchCurrencies(import.meta.env.VITE_CURRENCY_API_KEY)
      if ('data' in result) {
        return { currencies: result.data, error: '' }
      } else {
        return { currencies: [], error: `API Error: ${result.message}` }
      }
    } finally {
      setLoading(false)
    }
  }

  const convert = async (fromCurrency: string, toCurrency: string, amount: number, date?: string) => {
    setLoading(true)
    try {
      const result = await fetchConversionRate(import.meta.env.VITE_CURRENCY_API_KEY, fromCurrency, toCurrency, date)
      if ('data' in result) {
        const rate = result.data
        const converted = (amount * rate).toFixed(2)
        return { result: `${amount} ${fromCurrency} = ${converted} ${toCurrency}`, error: '' }
      } else {
        return { result: '', error: `API Error: ${result.message}` }
      }
    } finally {
      setLoading(false)
    }
  }

  return { loadCurrencies, convert }
}