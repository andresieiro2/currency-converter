import styled from 'styled-components'
import { NumericFormat } from 'react-number-format'
import type { AmountInputProps } from '../types'

const Input = styled.input`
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

export default function AmountInput({ value, onChange }: AmountInputProps) {
  return (
    <NumericFormat
      customInput={Input}
      thousandSeparator=","
      decimalSeparator="."
      decimalScale={2}
      allowNegative={false}
      value={value}
      onValueChange={(values) => onChange(values.value)}
      placeholder="Enter amount"
    />
  )
}