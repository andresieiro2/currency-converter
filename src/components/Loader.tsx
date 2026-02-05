import styled from 'styled-components'

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(30, 31, 34, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
`

const Spinner = styled.div`
  border: 6px solid #40444b;
  border-top: 6px solid #5865f2;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`

export default function Loader() {
  return (
    <Overlay>
      <Spinner />
    </Overlay>
  )
}