
import { Routes, Route, Navigate } from 'react-router'

import Header from './composants/Header.jsx'
import Sidebar from './composants/Sidebar.jsx'


const App = () => {
  return (
    <>
      <Sidebar />
      <Header />

      <main>
        <Routes>
          
        </Routes>
      </main>
    </>
  )
}

export default App
