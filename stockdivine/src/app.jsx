import { Routes, Route, Navigate } from 'react-router'

import Header from './composants/Header.jsx'
import Sidebar from './composants/Sidebar.jsx'

import Dashboard from './pages/Dashboard.jsx'
import Activity from "./pages/Activity.jsx";

const App = () => {
  return (
    <div className="app">
      <Sidebar />

      <div className="app__content">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/activity" element={<Activity />} />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;