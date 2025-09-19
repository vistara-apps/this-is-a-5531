import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Save, Play, Eye, Code, ArrowLeft } from 'lucide-react'
import { useCalculator } from '../context/CalculatorContext'
import CalculatorBuilder from '../components/CalculatorBuilder'
import CalculatorPreview from '../components/CalculatorPreview'
import EmbedCodeModal from '../components/EmbedCodeModal'

const Builder = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getCalculator, saveCalculator } = useCalculator()
  
  const [calculator, setCalculator] = useState({
    name: '',
    description: '',
    inputs: [],
    formula: '',
    monetizationType: 'free',
    price: 0
  })
  
  const [activeTab, setActiveTab] = useState('builder')
  const [showEmbedModal, setShowEmbedModal] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  
  // Load calculator if editing
  useEffect(() => {
    if (id) {
      const existing = getCalculator(id)
      if (existing) {
        setCalculator(existing)
      }
    }
  }, [id, getCalculator])
  
  const handleSave = async () => {
    if (!calculator.name.trim()) {
      alert('Please enter a calculator name')
      return
    }
    
    setIsSaving(true)
    try {
      const saved = saveCalculator(calculator)
      setCalculator(saved)
      
      // If this is a new calculator, redirect to edit mode
      if (!id) {
        navigate(`/builder/${saved.id}`, { replace: true })
      }
      
      // Show success feedback
      setTimeout(() => setIsSaving(false), 1000)
    } catch (error) {
      console.error('Error saving calculator:', error)
      setIsSaving(false)
    }
  }
  
  const handleInputChange = (field, value) => {
    setCalculator(prev => ({
      ...prev,
      [field]: value
    }))
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate('/my-calculators')}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">
              {id ? 'Edit Calculator' : 'Create Calculator'}
            </h1>
            <p className="text-text-secondary">
              {calculator.name || 'Untitled Calculator'}
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowEmbedModal(true)}
            className="btn-secondary text-sm"
            disabled={!calculator.name}
          >
            <Code className="h-4 w-4 mr-1" />
            Embed Code
          </button>
          
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="btn-primary text-sm"
          >
            <Save className="h-4 w-4 mr-1" />
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="border-b">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('builder')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'builder'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Builder
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'preview'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            <Eye className="h-4 w-4 mr-1 inline" />
            Preview
          </button>
        </nav>
      </div>
      
      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {activeTab === 'builder' ? (
            <CalculatorBuilder 
              calculator={calculator}
              onChange={handleInputChange}
            />
          ) : (
            <CalculatorPreview calculator={calculator} />
          )}
        </div>
        
        <div className="lg:col-span-1">
          <div className="card space-y-4 sticky top-4">
            <h3 className="font-semibold text-text-primary">Calculator Settings</h3>
            
            <div className="input-group">
              <label className="block text-sm font-medium text-text-primary">
                Calculator Name
              </label>
              <input
                type="text"
                value={calculator.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter calculator name"
                className="input-field"
              />
            </div>
            
            <div className="input-group">
              <label className="block text-sm font-medium text-text-primary">
                Description
              </label>
              <textarea
                value={calculator.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe what this calculator does"
                rows="3"
                className="input-field resize-none"
              />
            </div>
            
            <div className="input-group">
              <label className="block text-sm font-medium text-text-primary">
                Monetization
              </label>
              <select
                value={calculator.monetizationType}
                onChange={(e) => handleInputChange('monetizationType', e.target.value)}
                className="input-field"
              >
                <option value="free">Free</option>
                <option value="one-time">One-time Purchase</option>
                <option value="subscription">Subscription</option>
              </select>
            </div>
            
            {calculator.monetizationType !== 'free' && (
              <div className="input-group">
                <label className="block text-sm font-medium text-text-primary">
                  Price ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={calculator.price}
                  onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
                  className="input-field"
                />
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Embed Code Modal */}
      {showEmbedModal && (
        <EmbedCodeModal
          calculator={calculator}
          onClose={() => setShowEmbedModal(false)}
        />
      )}
    </div>
  )
}

export default Builder