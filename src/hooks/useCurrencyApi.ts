
import { fetchCurrencies, fetchConversionRate } from '../services/currency'
import { useCurrencyContext } from '../contexts/useCurrencyContext'
import { API_KEY } from '../utils/constants'

export const useCurrencyApi = () => {
  const { setLoading } = useCurrencyContext()

  const loadCurrencies = async () => {
    setLoading(true)
    try {
      const result = await fetchCurrencies(API_KEY)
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
      const result = await fetchConversionRate(API_KEY, fromCurrency, toCurrency, date)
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