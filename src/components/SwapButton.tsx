import styled from 'styled-components'
import type { SwapButtonProps } from '../types'

const Button = styled.button`
  width: 100%;
  padding: 10px 20px;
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

export default function SwapButton({ onClick }: SwapButtonProps) {
  return (
    <Button type="button" onClick={onClick}>Swap ↔</Button>
  )
}