import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Membres from './pages/Membres'
import Evenements from './pages/Evenements'
import Formations from './pages/Formations'
import Budgets from './pages/Budgets'
import Feedbacks from './pages/Feedbacks'
import Engagements from './pages/Engagements'
import Ressources from './pages/Ressources'
import Swot from './pages/Swot'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/membres" element={<Membres />} />
          <Route path="/evenements" element={<Evenements />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/budgets" element={<Budgets />} />
          <Route path="/feedbacks" element={<Feedbacks />} />
          <Route path="/engagements" element={<Engagements />} />
          <Route path="/ressources" element={<Ressources />} />
          <Route path="/swot" element={<Swot />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

