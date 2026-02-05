

import Loader from './components/Loader'
import CurrencyConverter from './components/CurrencyConverter'
import { useCurrency, CurrencyProvider } from './contexts/CurrencyContext'


function AppContent() {
  const { loading } = useCurrency()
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
