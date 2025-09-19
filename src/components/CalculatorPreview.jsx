import React, { useState, useEffect } from 'react'
import { Calculator } from 'lucide-react'

const CalculatorPreview = ({ calculator }) => {
  const [values, setValues] = useState({})
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  
  // Initialize values with default values
  useEffect(() => {
    const initialValues = {}
    calculator.inputs?.forEach(input => {
      if (input.name) {
        initialValues[input.name] = input.defaultValue || (input.type === 'number' ? 0 : '')
      }
    })
    setValues(initialValues)
  }, [calculator.inputs])
  
  // Calculate result when values change
  useEffect(() => {
    if (calculator.formula && Object.keys(values).length > 0) {
      calculateResult()
    }
  }, [values, calculator.formula])
  
  const calculateResult = () => {
    try {
      let formula = calculator.formula
      
      // Replace variable names with their values
      Object.keys(values).forEach(varName => {
        const value = values[varName]
        const numValue = parseFloat(value) || 0
        formula = formula.replace(new RegExp(`\\b${varName}\\b`, 'g'), numValue.toString())
      })
      
      // Basic security: only allow safe mathematical operations
      const safeFormula = formula.replace(/[^0-9+\-*/.() ]/g, '')
      
      // Evaluate the formula
      const calculatedResult = eval(safeFormula)
      
      if (isNaN(calculatedResult)) {
        setError('Invalid calculation')
        setResult(null)
      } else {
        setResult(calculatedResult)
        setError('')
      }
    } catch (err) {
      setError('Error in formula')
      setResult(null)
    }
  }
  
  const handleInputChange = (inputName, value) => {
    setValues(prev => ({
      ...prev,
      [inputName]: value
    }))
  }
  
  const renderInput = (input) => {
    if (!input.name) return null
    
    switch (input.type) {
      case 'number':
        return (
          <input
            type="number"
            value={values[input.name] || ''}
            onChange={(e) => handleInputChange(input.name, e.target.value)}
            className="w-full p-3 border rounded-lg text-lg text-center focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="0"
          />
        )
      
      case 'text':
        return (
          <input
            type="text"
            value={values[input.name] || ''}
            onChange={(e) => handleInputChange(input.name, e.target.value)}
            className="w-full p-3 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder={input.label}
          />
        )
      
      case 'select':
        const options = input.options ? input.options.split('\n').filter(opt => opt.trim()) : []
        return (
          <select
            value={values[input.name] || ''}
            onChange={(e) => handleInputChange(input.name, e.target.value)}
            className="w-full p-3 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Select {input.label}</option>
            {options.map((option, index) => (
              <option key={index} value={option.trim()}>
                {option.trim()}
              </option>
            ))}
          </select>
        )
      
      case 'checkbox':
        return (
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={values[input.name] || false}
              onChange={(e) => handleInputChange(input.name, e.target.checked)}
              className="w-5 h-5 text-primary rounded focus:ring-primary"
            />
            <span className="text-lg">{input.label}</span>
          </label>
        )
      
      default:
        return null
    }
  }
  
  if (!calculator.name) {
    return (
      <div className="card text-center py-8">
        <Calculator className="h-12 w-12 text-text-secondary mx-auto mb-4" />
        <p className="text-text-secondary">
          Configure your calculator to see the preview
        </p>
      </div>
    )
  }
  
  return (
    <div className="max-w-md mx-auto">
      {/* Calculator Widget */}
      <div className="bg-surface rounded-2xl shadow-lg p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-xl font-semibold text-text-primary">
            {calculator.name}
          </h2>
          {calculator.description && (
            <p className="text-sm text-text-secondary">
              {calculator.description}
            </p>
          )}
        </div>
        
        {/* Result Display */}
        {(result !== null || error) && (
          <div className="bg-gray-100 rounded-xl p-4 text-center">
            {error ? (
              <div className="text-red-500 text-sm">{error}</div>
            ) : (
              <div className="text-2xl font-bold text-text-primary">
                {typeof result === 'number' ? result.toLocaleString() : result}
              </div>
            )}
          </div>
        )}
        
        {/* Input Fields */}
        <div className="space-y-4">
          {calculator.inputs?.map((input) => (
            input.name && (
              <div key={input.id} className="space-y-2">
                <label className="block text-sm font-medium text-text-primary">
                  {input.label || input.name}
                </label>
                {renderInput(input)}
              </div>
            )
          ))}
        </div>
        
        {calculator.inputs?.length === 0 && (
          <div className="text-center py-4 text-text-secondary">
            <p className="text-sm">No input fields configured</p>
          </div>
        )}
        
        {!calculator.formula && calculator.inputs?.length > 0 && (
          <div className="text-center py-4 text-text-secondary">
            <p className="text-sm">No formula configured</p>
          </div>
        )}
        
        {/* Monetization Info */}
        {calculator.monetizationType !== 'free' && (
          <div className="border-t pt-4 text-center">
            <div className="text-sm text-text-secondary">
              {calculator.monetizationType === 'one-time' ? 'One-time purchase' : 'Subscription'}
            </div>
            <div className="text-lg font-semibold text-primary">
              ${calculator.price}
              {calculator.monetizationType === 'subscription' && '/month'}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CalculatorPreview