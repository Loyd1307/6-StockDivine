import { createRoot } from 'react-dom/client'

const App = () => {
  return (
    <div>
      <Header />
    </div>
  )
}

const root = createRoot(document.getElementById('root'))
root.render(<App />)