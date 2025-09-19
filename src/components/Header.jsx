import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Calculator, Plus, Store, User } from 'lucide-react'

const Header = () => {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <header className="bg-surface border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <Calculator className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-text-primary">Calcify</span>
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              <Link 
                to="/builder" 
                className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                  isActive('/builder') ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Plus className="h-4 w-4" />
                <span>Builder</span>
              </Link>
              
              <Link 
                to="/marketplace" 
                className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                  isActive('/marketplace') ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Store className="h-4 w-4" />
                <span>Marketplace</span>
              </Link>
              
              <Link 
                to="/my-calculators" 
                className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                  isActive('/my-calculators') ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <User className="h-4 w-4" />
                <span>My Calculators</span>
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="btn-primary">
              Sign In
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex justify-center space-x-4">
            <Link 
              to="/builder" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/builder') ? 'bg-primary text-white' : 'text-text-secondary'
              }`}
            >
              <Plus className="h-4 w-4" />
              <span className="text-sm">Builder</span>
            </Link>
            
            <Link 
              to="/marketplace" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/marketplace') ? 'bg-primary text-white' : 'text-text-secondary'
              }`}
            >
              <Store className="h-4 w-4" />
              <span className="text-sm">Market</span>
            </Link>
            
            <Link 
              to="/my-calculators" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/my-calculators') ? 'bg-primary text-white' : 'text-text-secondary'
              }`}
            >
              <User className="h-4 w-4" />
              <span className="text-sm">Mine</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header