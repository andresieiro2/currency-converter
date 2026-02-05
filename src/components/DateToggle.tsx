import { useState } from 'react'
import styled from 'styled-components'
import DateInput from './DateInput'

const Row = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
`

const Label = styled.label`
  flex: 1;
  font-weight: 500;
  color: #b9bbbe;
  min-width: 60px;
`

const Button = styled.button`
  padding: 8px 16px;
  background-color: #5865f2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
  &:hover {
    background-color: #4752c4;
  }
  &:active {
    background-color: #3c45a5;
  }
`

const HideButton = styled.button`
  padding: 8px 16px;
  background-color: #f04747;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
  &:hover {
    background-color: #d84040;
  }
  &:active {
    background-color: #c03535;
  }
`

interface DateToggleProps {
  onDateChange: (date: string) => void
}

export default function DateToggle({ onDateChange }: DateToggleProps) {
  const [showDate, setShowDate] = useState(false)
  const [date, setDate] = useState('')

  const handleShow = () => {
    setShowDate(true)
  }

  const handleHide = () => {
    setShowDate(false)
    setDate('')
    onDateChange('')
  }

  const handleDateChange = (newDate: string) => {
    setDate(newDate)
    onDateChange(newDate)
  }

  return showDate ? (
    <Row>
      <Label>Date:</Label>
      <DateInput value={date} onChange={handleDateChange} />
      <HideButton type="button" onClick={handleHide}>Hide</HideButton>
    </Row>
  ) : (
    <Row>
      <Button type="button" onClick={handleShow}>📅 Set specific date</Button>
    </Row>
  )
}