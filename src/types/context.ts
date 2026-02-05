import type { ReactNode } from 'react'

export interface CurrencyContextType {
  currencies: string[]
  fromCurrency: string
  toCurrency: string
  amount: string
  date: string
  result: string
  error: string
  loading: boolean
  setLoading: (loading: boolean) => void
  setCurrencies: (currencies: string[]) => void
  setFromCurrency: (currency: string) => void
  setToCurrency: (currency: string) => void
  setAmount: (amount: string) => void
  setDate: (date: string) => void
  setResult: (result: string) => void
  setError: (error: string) => void
}

export interface CurrencyProviderProps {
  children: ReactNode
}