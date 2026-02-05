import { useEffect } from 'react'
import styled from 'styled-components'
import CurrencySelector from './CurrencySelector'
import AmountInput from './AmountInput'
import DateToggle from './DateToggle'
import ConvertButton from './ConvertButton'
import SwapButton from './SwapButton'
import Result from './Result'
import ErrorMessage from './ErrorMessage'
import { useCurrencyContext } from '../contexts/useCurrencyContext'
import { useCurrencyApi } from '../hooks/useCurrencyApi'
import { US_DOLLAR, EURO } from '../utils/constants'

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Whitney', 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
  background-color: #36393f;
  color: #dcddde;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`

const Title = styled.h1`
  text-align: center;
  color: #ffffff;
  margin-bottom: 20px;
  font-weight: 600;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
  background-color: #2f3136;
  padding: 20px;
  border-radius: 8px;
`

const Row = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: nowrap;
  width: 100%;

  &.amount-row {
    flex-direction: row;
    align-items: center;
    gap: 10px;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    flex-wrap: wrap;
    &.amount-row {
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
    }
  }
`

const Label = styled.label`
  flex: 1 1 100px;
  font-weight: 500;
  color: #b9bbbe;
  min-width: 60px;
  word-break: break-word;
  @media (max-width: 600px) {
    flex: unset;
    min-width: 0;
    margin-bottom: 2px;
  }
`
export default function CurrencyConverter() {
  const {
    currencies,
    fromCurrency,
    toCurrency,
    amount,
    date,
    result,
    error,
    setCurrencies,
    setFromCurrency,
    setToCurrency,
    setAmount,
    setDate,
    setResult,
    setError
  } = useCurrencyContext()

  const { loadCurrencies, convert } = useCurrencyApi()

  useEffect(() => {
    if(currencies && currencies.length > 0) return;

    loadCurrencies().then(data => {
      if (data.error) {
        setError(data.error)
        return
      }

      if (data.currencies.length === 0) {
        return
      }
      if (!data.currencies.includes(US_DOLLAR) || !data.currencies.includes(EURO)) {
        setError('Default currencies USD or EUR are not available.')
        return
      }

      setCurrencies(data.currencies)
      setFromCurrency(US_DOLLAR)
      setToCurrency(EURO)
    })
  }, [currencies, setCurrencies, setError, setFromCurrency, setToCurrency, loadCurrencies])

  const handleSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setResult('')

    const numAmount = parseFloat(amount)
    if (!amount || numAmount <= 0) {
      setError('Please enter a valid positive amount.')
      return
    }

    if (date) {
      const selectedDate = new Date(date)
      const today = new Date()
      if (selectedDate > today) {
        setError('Conversion date cannot be in the future.')
        return
      }
    }

    if (!fromCurrency || !toCurrency) {
      setError('Please select both currencies.')
      return
    }

    const data = await convert(fromCurrency, toCurrency, numAmount, date)
    if (data.error) {
      setError(data.error)
    } else {
      setResult(data.result)
    }
  }

  return (
    <Container>
      <Title>Currency Converter</Title>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Label>From:</Label>
          <CurrencySelector
            currencies={currencies}
            value={fromCurrency}
            onChange={setFromCurrency}
            placeholder="Select currency"
          />
          <Label>To:</Label>
          <CurrencySelector
            currencies={currencies}
            value={toCurrency}
            onChange={setToCurrency}
            placeholder="Select currency"
          />
        </Row>
        <Row>
          <SwapButton onClick={handleSwap} />
        </Row>
        <Row className="amount-row">
          <Label>Amount:</Label>
          <div style={{ flex: 2, minWidth: 0 }}>
            <AmountInput value={amount} onChange={setAmount} />
          </div>
        </Row>
        <DateToggle onDateChange={setDate} />
        <Row>
          <ConvertButton onClick={() => {}} />
        </Row>
      </Form>
      {result && <Result result={result} />}
      {error && <ErrorMessage error={error} />}
    </Container>
  )
}