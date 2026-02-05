
import type { ApiResponse } from '../types'
import { API_BASE_URL, HISTORICAL_RATES, LATEST_RATES } from '../utils/constants'

export const fetchCurrencies = async (apiKey: string): Promise<ApiResponse<string[]>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/currencies?apikey=${apiKey}`)
    if (!response.ok) {
      return { code: response.status, message: `Failed to fetch currencies: ${response.statusText}` }
    }
    const data = await response.json()
    if (data.data) {
      return { data: Object.keys(data.data) }
    } else {
      return { code: 500, message: 'Invalid response format' }
    }
  } catch {
    return { code: 500, message: 'Network error while fetching currencies' }
  }
}

export const fetchConversionRate = async (apiKey: string, fromCurrency: string, toCurrency: string, date?: string): Promise<ApiResponse<number>> => {
  try {
    const dateParam = date ? `&date=${date}` : ''
    const service = date ? HISTORICAL_RATES : LATEST_RATES;

    const response = await fetch(`${API_BASE_URL}/${service}?base_currency=${fromCurrency}&currencies=${toCurrency}&apikey=${apiKey}${dateParam}`)
    if (!response.ok) {
      return { code: response.status, message: `Failed to fetch conversion rate: ${response.statusText}` }
    }
    const data = await response.json()
    if (data.data && data.data[toCurrency]) {
      return { data: data.data[toCurrency].value }
    } else {
      return { code: 500, message: 'Invalid response format' }
    }
  } catch {
    return { code: 500, message: 'Network error while fetching conversion rate' }
  }
}