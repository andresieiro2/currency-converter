import styled from 'styled-components'
import type { ErrorMessageProps } from '../types'

const ErrorDiv = styled.div`
  margin-top: 20px;
  padding: 10px;
  background-color: #2f3136;
  color: #f04747;
  border: 1px solid #202225;
  border-radius: 4px;
  text-align: center;
`

export default function ErrorMessage({ error }: ErrorMessageProps) {
  return <ErrorDiv>{error}</ErrorDiv>
}