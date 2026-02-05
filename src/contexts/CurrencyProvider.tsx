import { useState } from 'react'
import type { CurrencyProviderProps } from '../types'
import { CurrencyContext } from './CurrencyContext'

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