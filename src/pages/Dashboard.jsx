import React from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  Package, 
  Video, 
  Users, 
  TrendingUp,
  Clock,
  Target,
  Zap
} from 'lucide-react'
import { useUser } from '../context/UserContext'

const Dashboard = () => {
  const { user, projects } = useUser()

  const quickStats = [
    { label: 'Active Projects', value: projects.length, icon: Target, color: 'text-primary' },
    { label: 'Templates Used', value: 12, icon: Package, color: 'text-accent' },
    { label: 'Coaching Hours', value: 8, icon: Video, color: 'text-green-600' },
    { label: 'Community Posts', value: 23, icon: Users, color: 'text-purple-600' },
  ]

  const featuredContent = [
    {
      title: 'Launch Your MVP in 30 Days',
      description: 'Step-by-step guide to building and launching your minimum viable product',
      type: 'Coaching',
      icon: Video,
      time: '45 min',
      href: '/coaching'
    },
    {
      title: 'SaaS Landing Page Template',
      description: 'High-converting landing page template for software products',
      type: 'Template',
      icon: Package,
      downloads: '2.3k',
      href: '/kits'
    },
    {
      title: 'Funding Strategy Workshop',
      description: 'Live workshop on securing seed funding for early-stage startups',
      type: 'Community',
      icon: Users,
      participants: '127',
      href: '/community'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold mb-4">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-blue-100 text-lg mb-6">
            Ready to accelerate your startup journey? Let's turn your ideas into reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/planner" className="btn-secondary bg-white text-primary hover:bg-blue-50">
              <FileText className="w-5 h-5 mr-2" />
              Start Planning
            </Link>
            <Link to="/kits" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
              <Package className="w-5 h-5 mr-2" />
              Browse Templates
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-gray-100`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Projects */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Your Projects</h2>
          <Link to="/planner" className="text-primary hover:text-blue-600 font-medium">
            Create New →
          </Link>
        </div>
        
        {projects.length > 0 ? (
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.projectId} className="border border-gray-200 rounded-lg p-4 hover:shadow-card transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary mb-2">{project.projectName}</h3>
                    <p className="text-text-secondary text-sm mb-3">{project.businessPlan.idea}</p>
                    <div className="flex items-center gap-4 text-xs text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(project.createdAt).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Package className="w-3 h-3" />
                        {project.launchKitConfigs.length} templates
                      </span>
                    </div>
                  </div>
                  <Link to="/planner" className="btn-outline text-xs py-2 px-4">
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No projects yet</h3>
            <p className="text-text-secondary mb-4">Start building your business with our interactive planner</p>
            <Link to="/planner" className="btn-primary">
              Create Your First Project
            </Link>
          </div>
        )}
      </div>

      {/* Featured Content */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Featured for You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredContent.map((item, index) => (
            <Link key={index} to={item.href} className="feature-card block">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                  {item.type}
                </span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{item.title}</h3>
              <p className="text-text-secondary text-sm mb-4">{item.description}</p>
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <span>{item.time || item.downloads || item.participants}</span>
                <Zap className="w-4 h-4 text-accent" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard