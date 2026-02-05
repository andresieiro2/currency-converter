import styled from 'styled-components'
import type { ConvertButtonProps } from '../types'

const Button = styled.button`
  width: 100%;
  padding: 12px 20px;
  background-color: #57f287;
  color: #36393f;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  font-size: 16px;
  transition: background-color 0.2s;
  &:hover {
    background-color: #4ad66d;
  }
  &:active {
    background-color: #3bc55d;
  }
`

export default function ConvertButton({ onClick }: ConvertButtonProps) {
  return (
    <Button type="submit" onClick={onClick}>Convert</Button>
  )
}