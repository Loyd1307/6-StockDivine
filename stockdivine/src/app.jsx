import { Routes, Route, Navigate } from 'react-router'

import Header from './composants/Header.jsx'
import Sidebar from './composants/Sidebar.jsx'

import Dashboard from './pages/Dashboard.jsx'

const App = () => {
  return (
    <>
      <Sidebar />

      <div className="main-layout">

        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>

      </div>
    </>
  )
}

export default App