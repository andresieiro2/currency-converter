

import Loader from './components/Loader'
import CurrencyConverter from './components/CurrencyConverter'
import { useCurrencyContext } from './contexts/useCurrencyContext'
import { CurrencyProvider } from './contexts/CurrencyProvider'


function AppContent() {
  const { loading } = useCurrencyContext()
  return <>
    <CurrencyConverter />
    {loading && <Loader />}
  </>
}

function App() {
  return (
    <CurrencyProvider>
      <AppContent />
    </CurrencyProvider>
  )
}

export default App
