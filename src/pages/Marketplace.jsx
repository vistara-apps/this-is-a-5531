import React, { useState } from 'react'
import { Search, Filter, Star, DollarSign, Download, Eye } from 'lucide-react'

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [priceFilter, setPriceFilter] = useState('all')
  
  // Sample marketplace calculators (in a real app, this would come from an API)
  const marketplaceCalculators = [
    {
      id: 'sample-1',
      name: 'Mortgage Calculator',
      description: 'Calculate monthly mortgage payments with taxes and insurance',
      creator: 'John Smith',
      category: 'Finance',
      price: 4.99,
      monetizationType: 'one-time',
      rating: 4.8,
      downloads: 1240,
      preview: true
    },
    {
      id: 'sample-2',
      name: 'Calorie Tracker',
      description: 'Track daily calorie intake and calculate nutritional goals',
      creator: 'Sarah Johnson',
      category: 'Health',
      price: 0,
      monetizationType: 'free',
      rating: 4.6,
      downloads: 5670,
      preview: true
    },
    {
      id: 'sample-3',
      name: 'ROI Calculator',
      description: 'Calculate return on investment for various scenarios',
      creator: 'Mike Chen',
      category: 'Business',
      price: 2.99,
      monetizationType: 'subscription',
      rating: 4.9,
      downloads: 890,
      preview: true
    },
    {
      id: 'sample-4',
      name: 'Grade Calculator',
      description: 'Calculate final grades based on assignments and exams',
      creator: 'Emily Davis',
      category: 'Education',
      price: 0,
      monetizationType: 'free',
      rating: 4.7,
      downloads: 3240,
      preview: true
    },
    {
      id: 'sample-5',
      name: 'Carbon Footprint Tracker',
      description: 'Calculate your environmental impact and carbon emissions',
      creator: 'Green Solutions',
      category: 'Environmental',
      price: 1.99,
      monetizationType: 'one-time',
      rating: 4.5,
      downloads: 670,
      preview: true
    },
    {
      id: 'sample-6',
      name: 'Tip Calculator Pro',
      description: 'Advanced tip calculator with bill splitting features',
      creator: 'Restaurant Apps',
      category: 'Lifestyle',
      price: 0.99,
      monetizationType: 'one-time',
      rating: 4.4,
      downloads: 2150,
      preview: true
    }
  ]
  
  const categories = ['all', 'Finance', 'Health', 'Business', 'Education', 'Environmental', 'Lifestyle']
  
  const filteredCalculators = marketplaceCalculators.filter(calc => {
    const matchesSearch = calc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         calc.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = category === 'all' || calc.category === category
    const matchesPrice = priceFilter === 'all' ||
                        (priceFilter === 'free' && calc.price === 0) ||
                        (priceFilter === 'paid' && calc.price > 0)
    
    return matchesSearch && matchesCategory && matchesPrice
  })
  
  const getPriceBadge = (calculator) => {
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
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Calculator Marketplace</h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Discover powerful calculators created by our community. Find the perfect tool for your needs 
          or get inspired for your next creation.
        </p>
      </div>
      
      {/* Search and Filters */}
      <div className="card">
        <div className="space-y-4 md:space-y-0 md:flex md:items-center md:space-x-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search calculators..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          {/* Category Filter */}
          <div className="md:w-48">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
          
          {/* Price Filter */}
          <div className="md:w-32">
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Prices</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-text-secondary">
          {filteredCalculators.length} calculator{filteredCalculators.length !== 1 ? 's' : ''} found
        </p>
      </div>
      
      {/* Calculator Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCalculators.map((calculator) => (
          <div key={calculator.id} className="card hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-text-primary truncate">
                    {calculator.name}
                  </h3>
                  <p className="text-sm text-text-secondary mt-1">
                    by {calculator.creator}
                  </p>
                </div>
                <div className="ml-2">
                  {getPriceBadge(calculator)}
                </div>
              </div>
              
              {/* Description */}
              <p className="text-sm text-text-secondary line-clamp-3">
                {calculator.description}
              </p>
              
              {/* Metadata */}
              <div className="flex items-center justify-between text-sm text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{calculator.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Download className="h-4 w-4" />
                  <span>{calculator.downloads.toLocaleString()}</span>
                </div>
              </div>
              
              {/* Category */}
              <div className="flex items-center justify-between">
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                  {calculator.category}
                </span>
              </div>
              
              {/* Actions */}
              <div className="flex space-x-2 pt-4 border-t">
                <button className="flex-1 btn-secondary text-sm">
                  <Eye className="h-3 w-3 mr-1" />
                  Preview
                </button>
                
                {calculator.price > 0 ? (
                  <button className="flex-1 btn-primary text-sm">
                    <DollarSign className="h-3 w-3 mr-1" />
                    Buy
                  </button>
                ) : (
                  <button className="flex-1 btn-accent text-sm">
                    <Download className="h-3 w-3 mr-1" />
                    Get Free
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredCalculators.length === 0 && (
        <div className="card text-center py-12">
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <Search className="h-8 w-8 text-text-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">
              No calculators found
            </h3>
            <p className="text-text-secondary">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
          </div>
        </div>
      )}
      
      {/* Call to Action */}
      <div className="card-elevated text-center space-y-6 bg-gradient-to-r from-primary/5 to-accent/5">
        <h2 className="text-2xl font-semibold text-text-primary">
          Share Your Calculator
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Have a great calculator idea? Create and share it with the community. 
          You can even monetize it and earn revenue from your work.
        </p>
        <div className="space-x-4">
          <button className="btn-primary">
            Publish Calculator
          </button>
          <button className="btn-secondary">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

export default Marketplace