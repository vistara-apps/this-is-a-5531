import React, { createContext, useContext, useState, useEffect } from 'react'

const CalculatorContext = createContext()

export const useCalculator = () => {
  const context = useContext(CalculatorContext)
  if (!context) {
    throw new Error('useCalculator must be used within a CalculatorProvider')
  }
  return context
}

export const CalculatorProvider = ({ children }) => {
  const [calculators, setCalculators] = useState([])
  
  // Load calculators from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('calcify_calculators')
    if (saved) {
      setCalculators(JSON.parse(saved))
    }
  }, [])
  
  // Save calculators to localStorage
  useEffect(() => {
    localStorage.setItem('calcify_calculators', JSON.stringify(calculators))
  }, [calculators])
  
  const saveCalculator = (calculator) => {
    const id = calculator.id || Date.now().toString()
    const newCalculator = {
      ...calculator,
      id,
      createdAt: calculator.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    setCalculators(prev => {
      const existing = prev.findIndex(c => c.id === id)
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = newCalculator
        return updated
      }
      return [...prev, newCalculator]
    })
    
    return newCalculator
  }
  
  const deleteCalculator = (id) => {
    setCalculators(prev => prev.filter(c => c.id !== id))
  }
  
  const getCalculator = (id) => {
    return calculators.find(c => c.id === id)
  }
  
  const duplicateCalculator = (id) => {
    const original = getCalculator(id)
    if (!original) return null
    
    const duplicate = {
      ...original,
      id: Date.now().toString(),
      name: `${original.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    setCalculators(prev => [...prev, duplicate])
    return duplicate
  }
  
  return (
    <CalculatorContext.Provider value={{
      calculators,
      saveCalculator,
      deleteCalculator,
      getCalculator,
      duplicateCalculator
    }}>
      {children}
    </CalculatorContext.Provider>
  )
}