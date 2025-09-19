import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, Edit, Trash2, Copy, ExternalLink, DollarSign } from 'lucide-react'
import { useCalculator } from '../context/CalculatorContext'

const MyCalculators = () => {
  const { calculators, deleteCalculator, duplicateCalculator } = useCalculator()
  
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this calculator?')) {
      deleteCalculator(id)
    }
  }
  
  const handleDuplicate = (id) => {
    duplicateCalculator(id)
  }
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }
  
  const getMonetizationBadge = (calculator) => {
    if (calculator.monetizationType === 'free') {
      return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Free</span>
    } else if (calculator.monetizationType === 'one-time') {
      return <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">${calculator.price}</span>
    } else {
      return <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">${calculator.price}/mo</span>
    }
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">My Calculators</h1>
          <p className="text-text-secondary">
            Manage your custom calculators and track their performance
          </p>
        </div>
        
        <Link to="/builder" className="btn-primary">
          <Plus className="h-4 w-4 mr-1" />
          New Calculator
        </Link>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">{calculators.length}</div>
          <div className="text-sm text-text-secondary">Total Calculators</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">
            {calculators.filter(c => c.monetizationType !== 'free').length}
          </div>
          <div className="text-sm text-text-secondary">Monetized</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-text-primary">0</div>
          <div className="text-sm text-text-secondary">Total Embeds</div>
        </div>
      </div>
      
      {/* Calculators List */}
      <div className="space-y-4">
        {calculators.length === 0 ? (
          <div className="card text-center py-12">
            <div className="max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                <Plus className="h-8 w-8 text-text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary">
                No calculators yet
              </h3>
              <p className="text-text-secondary">
                Create your first calculator to get started building powerful calculation tools.
              </p>
              <Link to="/builder" className="btn-primary inline-block">
                Create Calculator
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {calculators.map((calculator) => (
              <div key={calculator.id} className="card hover:shadow-lg transition-shadow">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-text-primary truncate">
                        {calculator.name}
                      </h3>
                      <p className="text-sm text-text-secondary line-clamp-2 mt-1">
                        {calculator.description || 'No description'}
                      </p>
                    </div>
                    <div className="ml-4">
                      {getMonetizationBadge(calculator)}
                    </div>
                  </div>
                  
                  {/* Metadata */}
                  <div className="flex items-center justify-between text-sm text-text-secondary">
                    <div className="space-y-1">
                      <div>Created: {formatDate(calculator.createdAt)}</div>
                      <div>Fields: {calculator.inputs?.length || 0}</div>
                    </div>
                    <div className="text-right space-y-1">
                      <div>Updated: {formatDate(calculator.updatedAt)}</div>
                      <div>Formula: {calculator.formula ? 'Yes' : 'No'}</div>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t">
                    <Link 
                      to={`/builder/${calculator.id}`}
                      className="btn-primary text-sm flex-1 sm:flex-none text-center"
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Link>
                    
                    <button
                      onClick={() => handleDuplicate(calculator.id)}
                      className="btn-secondary text-sm flex-1 sm:flex-none"
                    >
                      <Copy className="h-3 w-3 mr-1" />
                      Duplicate
                    </button>
                    
                    <button
                      onClick={() => window.open(`/embed/${calculator.id}`, '_blank')}
                      className="btn-secondary text-sm flex-1 sm:flex-none"
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Preview
                    </button>
                    
                    <button
                      onClick={() => handleDelete(calculator.id)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyCalculators