import { createRoot } from 'react-dom/client'
import Sidebar from './composants/Sidebar.jsx'

const App = () => {
  return (
    <div>
      <Sidebar />
    </div>
  )
}

const root = createRoot(document.getElementById('root'))
root.render(<App />)