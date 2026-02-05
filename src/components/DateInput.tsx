import styled from 'styled-components'
import type { DateInputProps } from '../types'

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

export default function DateInput({ value, onChange }: DateInputProps) {
  return (
    <Input
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}