import React, { useState } from 'react'
import { 
  Users, 
  MessageSquare, 
  Calendar, 
  TrendingUp,
  Plus,
  Search,
  Filter,
  Clock,
  Heart,
  Reply,
  Crown,
  Target
} from 'lucide-react'

const Community = () => {
  const [activeTab, setActiveTab] = useState('discussions')
  const [searchTerm, setSearchTerm] = useState('')

  const discussions = [
    {
      id: 1,
      title: 'How to validate your MVP before building?',
      author: 'Sarah Kim',
      avatar: 'SK',
      category: 'Product',
      replies: 23,
      likes: 45,
      timestamp: '2 hours ago',
      content: 'I have an idea for a productivity app but want to validate it properly before investing time in development. What are the best methods you\'ve used?',
      tags: ['MVP', 'Validation', 'Product Development']
    },
    {
      id: 2,
      title: 'Pricing strategy for B2B SaaS - Need advice',
      author: 'Marcus Chen',
      avatar: 'MC',
      category: 'Business',
      replies: 18,
      likes: 32,
      timestamp: '4 hours ago',
      content: 'Struggling with pricing our new B2B analytics tool. Should we go with per-user pricing or feature-based tiers?',
      tags: ['Pricing', 'B2B', 'SaaS', 'Strategy']
    },
    {
      id: 3,
      title: 'Successfully raised our seed round! AMA',
      author: 'Jessica Rodriguez',
      avatar: 'JR',
      category: 'Funding',
      replies: 67,
      likes: 156,
      timestamp: '6 hours ago',
      content: 'Just closed our $500k seed round after 6 months of pitching. Happy to share lessons learned and answer any questions!',
      tags: ['Fundraising', 'Seed Round', 'AMA']
    },
    {
      id: 4,
      title: 'Best tools for remote team collaboration?',
      author: 'Alex Thompson',
      avatar: 'AT',
      category: 'Operations',
      replies: 41,
      likes: 78,
      timestamp: '8 hours ago',
      content: 'Our team just went fully remote. Looking for recommendations on tools that have worked well for other startups.',
      tags: ['Remote Work', 'Tools', 'Team Management']
    }
  ]

  const mastermindGroups = [
    {
      id: 1,
      name: 'B2B SaaS Founders',
      description: 'Weekly mastermind for B2B SaaS founders in the early stage',
      members: 12,
      maxMembers: 15,
      nextMeeting: '2024-01-15',
      industry: 'SaaS',
      stage: 'Early Stage'
    },
    {
      id: 2,
      name: 'E-commerce Growth Circle',
      description: 'Monthly deep dives on e-commerce growth strategies and challenges',
      members: 8,
      maxMembers: 10,
      nextMeeting: '2024-01-20',
      industry: 'E-commerce',
      stage: 'Growth Stage'
    },
    {
      id: 3,
      name: 'First-Time Founders',
      description: 'Support group for first-time founders navigating the startup journey',
      members: 18,
      maxMembers: 20,
      nextMeeting: '2024-01-18',
      industry: 'All',
      stage: 'Pre-Launch'
    }
  ]

  const tabs = [
    { id: 'discussions', name: 'Discussions', icon: MessageSquare },
    { id: 'masterminds', name: 'Masterminds', icon: Users },
    { id: 'events', name: 'Events', icon: Calendar },
  ]

  const categories = [
    { name: 'All', count: 234 },
    { name: 'Product', count: 45 },
    { name: 'Business', count: 67 },
    { name: 'Funding', count: 23 },
    { name: 'Operations', count: 34 },
    { name: 'Marketing', count: 65 }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-4">Community</h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Connect with fellow entrepreneurs, share knowledge, and grow together in a supportive community of founders.
        </p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Members', value: '2,347', icon: Users, color: 'text-primary' },
          { label: 'Discussions', value: '834', icon: MessageSquare, color: 'text-green-600' },
          { label: 'Mastermind Groups', value: '23', icon: Target, color: 'text-purple-600' },
          { label: 'Success Stories', value: '156', icon: TrendingUp, color: 'text-accent' },
        ].map((stat, index) => (
          <div key={index} className="card text-center">
            <div className="flex justify-center mb-3">
              <div className="p-3 bg-gray-100 rounded-full">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
            <div className="text-text-secondary text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="card">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'discussions' && (
            <div className="space-y-6">
              {/* Discussion Controls */}
              <div className="flex flex-col lg:flex-row gap-4 justify-between">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                    <input
                      type="text"
                      placeholder="Search discussions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto">
                    {categories.map((category, index) => (
                      <button
                        key={index}
                        className="whitespace-nowrap px-3 py-2 text-sm bg-gray-100 text-text-secondary rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        {category.name} ({category.count})
                      </button>
                    ))}
                  </div>
                </div>
                <button className="btn-primary flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  New Discussion
                </button>
              </div>

              {/* Discussions List */}
              <div className="space-y-4">
                {discussions.map((discussion) => (
                  <div key={discussion.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-card transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                        {discussion.avatar}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                            {discussion.category}
                          </span>
                          <span className="text-text-secondary text-sm">by {discussion.author}</span>
                          <span className="text-text-secondary text-sm">•</span>
                          <span className="text-text-secondary text-sm">{discussion.timestamp}</span>
                        </div>
                        
                        <h3 className="text-lg font-semibold text-text-primary mb-2 hover:text-primary cursor-pointer">
                          {discussion.title}
                        </h3>
                        
                        <p className="text-text-secondary mb-3 line-clamp-2">
                          {discussion.content}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {discussion.tags.map((tag, index) => (
                              <span key={index} className="text-xs bg-gray-100 text-text-secondary px-2 py-1 rounded-full">
                                #{tag}
                              </span>
                            ))}
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-text-secondary">
                            <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                              <Heart className="w-4 h-4" />
                              {discussion.likes}
                            </button>
                            <button className="flex items-center gap-1 hover:text-primary transition-colors">
                              <Reply className="w-4 h-4" />
                              {discussion.replies}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'masterminds' && (
            <div className="space-y-6">
              {/* Mastermind Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-text-primary mb-2">Mastermind Groups</h2>
                  <p className="text-text-secondary">
                    Join small, focused groups for peer-to-peer learning and accountability
                  </p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Create Group
                </button>
              </div>

              {/* Mastermind Groups */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mastermindGroups.map((group) => (
                  <div key={group.id} className="feature-card">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <Crown className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-text-primary">{group.name}</h3>
                          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                            {group.stage}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-text-secondary text-sm mb-4">{group.description}</p>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Members</span>
                        <span className="font-medium">{group.members}/{group.maxMembers}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(group.members / group.maxMembers) * 100}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Next Meeting</span>
                        <span className="font-medium">{new Date(group.nextMeeting).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <button className="btn-primary w-full">
                      {group.members < group.maxMembers ? 'Join Group' : 'Join Waitlist'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">Events Coming Soon</h3>
              <p className="text-text-secondary">
                We're planning exciting community events. Stay tuned for updates!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Community