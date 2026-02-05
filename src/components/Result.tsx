import styled from 'styled-components'
import type { ResultProps } from '../types'

const ResultDiv = styled.div`
  margin-top: 20px;
  padding: 10px;
  background-color: #2f3136;
  border: 1px solid #202225;
  border-radius: 4px;
  text-align: center;
  font-size: 18px;
  font-weight: 500;
  color: #57f287;
`

export default function Result({ result }: ResultProps) {
  return <ResultDiv>{result}</ResultDiv>
}