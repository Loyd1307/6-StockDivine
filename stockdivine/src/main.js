import { createRoot } from 'react-dom/client'
import Header from './composants/header.jsx'

const App = () => {
  return (
    <div>
      <Header />
    </div>
  )
}

const root = createRoot(document.getElementById('root'))
root.render(<App />)