import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Builder from './pages/Builder'
import Marketplace from './pages/Marketplace'
import MyCalculators from './pages/MyCalculators'
import { CalculatorProvider } from './context/CalculatorContext'

function App() {
  return (
    <CalculatorProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/builder/:id" element={<Builder />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/my-calculators" element={<MyCalculators />} />
          </Routes>
        </main>
      </div>
    </CalculatorProvider>
  )
}

export default App