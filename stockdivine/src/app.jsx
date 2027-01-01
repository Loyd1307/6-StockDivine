
import { Routes, Route, Navigate } from 'react-router'
import { lazy, Suspense } from 'react'

import Header from './composants/Header.jsx'
import Sidebar from './composants/Sidebar.jsx'

/* Chargement différé des pages */
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const Activity = lazy(() => import('./pages/Activity.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const App = () => {
  return (
    <div className="app">
      <Sidebar />

      <div className="app__content">
        <Header />

        <main>
          <Suspense fallback={<p>Chargement...</p>}>
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
              />

              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/activity" element={<Activity />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  )
}

export default App