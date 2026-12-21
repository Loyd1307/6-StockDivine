import { createRoot } from 'react-dom/client'
import Sidebar from './composants/Sidebar.jsx'
import Header from './composants/Header.jsx'

const App = () => {
  return (
    <div>
      <Sidebar />
      <Header />
    </div>
  )
}

const root = createRoot(document.getElementById('root'))
root.render(<App />)