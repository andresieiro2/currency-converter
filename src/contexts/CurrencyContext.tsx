import { createContext, useContext, useState } from 'react'
import type { CurrencyContextType, CurrencyProviderProps } from '../types'

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export const useCurrency = () => {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return context
}

export const CurrencyProvider = ({ children }: CurrencyProviderProps) => {
  const [currencies, setCurrencies] = useState<string[]>([])
  const [fromCurrency, setFromCurrency] = useState('')
  const [toCurrency, setToCurrency] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  return (
    <CurrencyContext.Provider value={{
      currencies,
      fromCurrency,
      toCurrency,
      amount,
      date,
      result,
      error,
      loading,
      setCurrencies,
      setFromCurrency,
      setToCurrency,
      setAmount,
      setDate,
      setResult,
      setError,
      setLoading
    }}>
      {children}
    </CurrencyContext.Provider>
  )
}