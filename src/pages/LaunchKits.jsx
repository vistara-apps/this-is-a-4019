import React, { useState } from 'react'
import { 
  Package, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Star,
  Globe,
  Mail,
  Smartphone,
  BarChart3
} from 'lucide-react'

const LaunchKits = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Templates', count: 48 },
    { id: 'landing', name: 'Landing Pages', count: 12 },
    { id: 'email', name: 'Email Marketing', count: 8 },
    { id: 'mobile', name: 'Mobile Apps', count: 6 },
    { id: 'analytics', name: 'Analytics', count: 4 },
  ]

  const templates = [
    {
      id: 1,
      name: 'SaaS Landing Page Pro',
      description: 'High-converting landing page template optimized for SaaS products with built-in analytics tracking.',
      category: 'landing',
      icon: Globe,
      downloads: 2340,
      rating: 4.9,
      price: 'Free',
      tags: ['React', 'Tailwind', 'Responsive'],
      preview: 'https://via.placeholder.com/400x250/3B82F6/FFFFFF?text=SaaS+Landing'
    },
    {
      id: 2,
      name: 'Email Onboarding Sequence',
      description: 'Complete 7-email onboarding sequence templates for new user activation and engagement.',
      category: 'email',
      icon: Mail,
      downloads: 1890,
      rating: 4.8,
      price: 'Pro',
      tags: ['Email', 'Automation', 'Copywriting'],
      preview: 'https://via.placeholder.com/400x250/10B981/FFFFFF?text=Email+Sequence'
    },
    {
      id: 3,
      name: 'Mobile MVP Framework',
      description: 'React Native template with essential features for rapid mobile app prototyping and development.',
      category: 'mobile',
      icon: Smartphone,
      downloads: 1560,
      rating: 4.7,
      price: 'Premium',
      tags: ['React Native', 'MVP', 'Cross-platform'],
      preview: 'https://via.placeholder.com/400x250/8B5CF6/FFFFFF?text=Mobile+MVP'
    },
    {
      id: 4,
      name: 'Analytics Dashboard Kit',
      description: 'Comprehensive dashboard template with charts, metrics, and reporting components for business intelligence.',
      category: 'analytics',
      icon: BarChart3,
      downloads: 980,
      rating: 4.6,
      price: 'Pro',
      tags: ['Dashboard', 'Charts', 'Analytics'],
      preview: 'https://via.placeholder.com/400x250/F59E0B/FFFFFF?text=Analytics+Dashboard'
    },
    {
      id: 5,
      name: 'E-commerce Starter',
      description: 'Complete e-commerce template with product catalog, shopping cart, and payment integration ready.',
      category: 'landing',
      icon: Globe,
      downloads: 2100,
      rating: 4.8,
      price: 'Premium',
      tags: ['E-commerce', 'Stripe', 'Inventory'],
      preview: 'https://via.placeholder.com/400x250/EF4444/FFFFFF?text=E-commerce+Store'
    },
    {
      id: 6,
      name: 'Newsletter Growth Kit',
      description: 'Email templates and signup forms designed to maximize newsletter subscriptions and engagement.',
      category: 'email',
      icon: Mail,
      downloads: 1450,
      rating: 4.7,
      price: 'Free',
      tags: ['Newsletter', 'Growth', 'Conversion'],
      preview: 'https://via.placeholder.com/400x250/06B6D4/FFFFFF?text=Newsletter+Kit'
    }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getPriceColor = (price) => {
    switch (price) {
      case 'Free': return 'text-green-600 bg-green-100'
      case 'Pro': return 'text-blue-600 bg-blue-100'
      case 'Premium': return 'text-purple-600 bg-purple-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-4">Essential Launch Kits</h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Pre-built, customizable templates for critical launch assets. 
          Accelerate your time to market with professional-grade resources.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="lg:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name} ({category.count})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="feature-card">
            {/* Preview Image */}
            <div className="relative mb-4 overflow-hidden rounded-lg">
              <img
                src={template.preview}
                alt={template.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
                <button className="bg-white text-text-primary px-4 py-2 rounded-lg flex items-center gap-2 font-medium">
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
              </div>
            </div>

            {/* Template Info */}
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <template.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{template.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriceColor(template.price)}`}>
                      {template.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm line-clamp-2">{template.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {template.tags.map((tag, index) => (
                  <span key={index} className="text-xs bg-gray-100 text-text-secondary px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <div className="flex items-center gap-4 text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    {template.downloads.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500" />
                    {template.rating}
                  </span>
                </div>
                <button className="btn-primary text-sm py-2 px-4">
                  Use Template
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">No templates found</h3>
          <p className="text-text-secondary">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* CTA Section */}
      <div className="card bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Need a Custom Template?</h2>
          <p className="text-blue-100 mb-6">
            Can't find what you're looking for? Our expert community can help you build custom templates tailored to your specific needs.
          </p>
          <button className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Request Custom Template
          </button>
        </div>
      </div>
    </div>
  )
}

export default LaunchKits