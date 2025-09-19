import React from 'react'
import { Link } from 'react-router-dom'
import { Calculator, Zap, Share, DollarSign, Code, Smartphone } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Calculator,
      title: "No-Code Builder",
      description: "Create sophisticated calculators without writing a single line of code"
    },
    {
      icon: Code,
      title: "Embeddable Widgets",
      description: "Generate code snippets to embed your calculators anywhere on the web"
    },
    {
      icon: DollarSign,
      title: "Monetization",
      description: "Set prices and earn revenue from your custom calculation tools"
    },
    {
      icon: Share,
      title: "Easy Sharing",
      description: "Share your calculators with the world through our marketplace"
    },
    {
      icon: Zap,
      title: "Real-time Preview",
      description: "See your calculator in action as you build it"
    },
    {
      icon: Smartphone,
      title: "Mobile Responsive",
      description: "Your calculators work perfectly on all devices"
    }
  ]
  
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary">
            Build and Share Powerful
            <span className="text-primary block">Calculators</span>
          </h1>
          <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
            Create custom calculation tools for your business, hobby, or professional needs. 
            No coding required - just ideas and formulas.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/builder" className="btn-primary text-lg px-8 py-3">
            Start Building
          </Link>
          <Link to="/marketplace" className="btn-secondary text-lg px-8 py-3">
            Explore Marketplace
          </Link>
        </div>
      </section>
      
      {/* Features Grid */}
      <section className="space-y-8">
        <h2 className="text-3xl font-semibold text-center text-text-primary">
          Everything You Need to Build Great Calculators
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="card hover:shadow-lg transition-shadow">
              <feature.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-text-primary">
                {feature.title}
              </h3>
              <p className="text-text-secondary">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="card-elevated text-center space-y-6 bg-gradient-to-r from-primary/5 to-accent/5">
        <h2 className="text-3xl font-semibold text-text-primary">
          Ready to Get Started?
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Join thousands of creators who are already building and monetizing their 
          custom calculators with Calcify.
        </p>
        <Link to="/builder" className="btn-accent text-lg px-8 py-3 inline-block">
          Create Your First Calculator
        </Link>
      </section>
    </div>
  )
}

export default Home