import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import BusinessPlanner from './pages/BusinessPlanner'
import LaunchKits from './pages/LaunchKits'
import Coaching from './pages/Coaching'
import Community from './pages/Community'
import { UserProvider } from './context/UserContext'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <UserProvider>
      <div className="min-h-screen bg-bg">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="flex-1 p-6 lg:ml-64">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/planner" element={<BusinessPlanner />} />
                <Route path="/kits" element={<LaunchKits />} />
                <Route path="/coaching" element={<Coaching />} />
                <Route path="/community" element={<Community />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </UserProvider>
  )
}

export default App