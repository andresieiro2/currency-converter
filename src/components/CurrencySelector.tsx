import styled from 'styled-components'
import type { CurrencySelectorProps } from '../types'

const Select = styled.select`
  flex: 2;
  padding: 8px;
  border: 1px solid #202225;
  border-radius: 4px;
  background-color: #40444b;
  color: #dcddde;
  font-family: inherit;
  &:focus {
    outline: none;
    border-color: #5865f2;
  }
`

export default function CurrencySelector({ currencies, value, onChange, placeholder }: CurrencySelectorProps) {
  return (
    <Select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{placeholder}</option>
      {currencies.map((curr) => (
        <option key={curr} value={curr}>{curr}</option>
      ))}
    </Select>
  )
}