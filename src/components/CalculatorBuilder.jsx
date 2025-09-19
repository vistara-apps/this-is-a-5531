import React from 'react'
import { Plus, Trash2, Move } from 'lucide-react'

const CalculatorBuilder = ({ calculator, onChange }) => {
  const addInput = () => {
    const newInput = {
      id: Date.now().toString(),
      name: '',
      label: '',
      type: 'number',
      defaultValue: '',
      required: true
    }
    
    onChange('inputs', [...calculator.inputs, newInput])
  }
  
  const updateInput = (index, field, value) => {
    const newInputs = [...calculator.inputs]
    newInputs[index] = { ...newInputs[index], [field]: value }
    onChange('inputs', newInputs)
  }
  
  const removeInput = (index) => {
    const newInputs = calculator.inputs.filter((_, i) => i !== index)
    onChange('inputs', newInputs)
  }
  
  const moveInput = (index, direction) => {
    const newInputs = [...calculator.inputs]
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    
    if (targetIndex >= 0 && targetIndex < newInputs.length) {
      [newInputs[index], newInputs[targetIndex]] = [newInputs[targetIndex], newInputs[index]]
      onChange('inputs', newInputs)
    }
  }
  
  return (
    <div className="space-y-6">
      {/* Input Fields */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Input Fields</h3>
          <button
            onClick={addInput}
            className="btn-primary text-sm"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Field
          </button>
        </div>
        
        <div className="space-y-4">
          {calculator.inputs.map((input, index) => (
            <div key={input.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-text-secondary">
                  Field {index + 1}
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => moveInput(index, 'up')}
                    disabled={index === 0}
                    className="p-1 text-text-secondary hover:text-text-primary disabled:opacity-50"
                  >
                    <Move className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => removeInput(index)}
                    className="p-1 text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="input-group">
                  <label className="block text-sm font-medium text-text-primary">
                    Variable Name
                  </label>
                  <input
                    type="text"
                    value={input.name}
                    onChange={(e) => updateInput(index, 'name', e.target.value)}
                    placeholder="e.g., price, quantity"
                    className="input-field text-sm"
                  />
                </div>
                
                <div className="input-group">
                  <label className="block text-sm font-medium text-text-primary">
                    Display Label
                  </label>
                  <input
                    type="text"
                    value={input.label}
                    onChange={(e) => updateInput(index, 'label', e.target.value)}
                    placeholder="e.g., Price, Quantity"
                    className="input-field text-sm"
                  />
                </div>
                
                <div className="input-group">
                  <label className="block text-sm font-medium text-text-primary">
                    Input Type
                  </label>
                  <select
                    value={input.type}
                    onChange={(e) => updateInput(index, 'type', e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="number">Number</option>
                    <option value="text">Text</option>
                    <option value="select">Dropdown</option>
                    <option value="checkbox">Checkbox</option>
                  </select>
                </div>
                
                <div className="input-group">
                  <label className="block text-sm font-medium text-text-primary">
                    Default Value
                  </label>
                  <input
                    type="text"
                    value={input.defaultValue}
                    onChange={(e) => updateInput(index, 'defaultValue', e.target.value)}
                    placeholder="Default value"
                    className="input-field text-sm"
                  />
                </div>
              </div>
              
              {input.type === 'select' && (
                <div className="input-group">
                  <label className="block text-sm font-medium text-text-primary">
                    Options (one per line)
                  </label>
                  <textarea
                    value={input.options || ''}
                    onChange={(e) => updateInput(index, 'options', e.target.value)}
                    placeholder="Option 1&#10;Option 2&#10;Option 3"
                    rows="3"
                    className="input-field text-sm resize-none"
                  />
                </div>
              )}
            </div>
          ))}
          
          {calculator.inputs.length === 0 && (
            <div className="text-center py-8 text-text-secondary">
              <p>No input fields yet. Add your first field to get started.</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Formula */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Calculation Formula</h3>
        
        <div className="input-group">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Formula
          </label>
          <textarea
            value={calculator.formula}
            onChange={(e) => onChange('formula', e.target.value)}
            placeholder="Enter your calculation formula using variable names (e.g., price * quantity * 1.08)"
            rows="4"
            className="input-field resize-none font-mono text-sm"
          />
          <p className="text-xs text-text-secondary mt-1">
            Use variable names from your input fields. Supported operations: +, -, *, /, (, ), Math functions.
          </p>
        </div>
        
        {calculator.inputs.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium text-text-primary mb-2">Available Variables:</h4>
            <div className="flex flex-wrap gap-2">
              {calculator.inputs.map((input) => (
                input.name && (
                  <span
                    key={input.id}
                    className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded cursor-pointer hover:bg-gray-200"
                    onClick={() => {
                      const textarea = document.querySelector('textarea[placeholder*="formula"]')
                      if (textarea) {
                        const start = textarea.selectionStart
                        const end = textarea.selectionEnd
                        const text = textarea.value
                        const before = text.substring(0, start)
                        const after = text.substring(end, text.length)
                        const newFormula = before + input.name + after
                        onChange('formula', newFormula)
                        
                        // Set cursor position after inserted variable
                        setTimeout(() => {
                          textarea.selectionStart = textarea.selectionEnd = start + input.name.length
                          textarea.focus()
                        }, 0)
                      }
                    }}
                  >
                    {input.name}
                  </span>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CalculatorBuilder