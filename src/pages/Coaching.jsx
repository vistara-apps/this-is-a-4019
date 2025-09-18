import React, { useState } from 'react'
import { 
  Video, 
  Play, 
  Clock, 
  Users, 
  Star,
  BookOpen,
  Calendar,
  MessageCircle,
  Zap
} from 'lucide-react'

const Coaching = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Content' },
    { id: 'strategy', name: 'Strategy' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'funding', name: 'Funding' },
    { id: 'product', name: 'Product' },
    { id: 'operations', name: 'Operations' }
  ]

  const coachingSessions = [
    {
      id: 1,
      title: 'Launch Your MVP in 30 Days',
      expertName: 'Sarah Chen',
      expertBio: 'Former Product Lead at Stripe, 3 successful exits',
      videoUrl: '#',
      transcript: 'Available',
      duration: '45 min',
      category: 'product',
      rating: 4.9,
      views: 3240,
      description: 'A comprehensive guide to building and launching your minimum viable product quickly and efficiently.',
      keyTopics: ['MVP Strategy', 'User Validation', 'Launch Planning', 'Metrics Tracking'],
      thumbnail: 'https://via.placeholder.com/320x180/3B82F6/FFFFFF?text=MVP+Launch'
    },
    {
      id: 2,
      title: 'Fundraising Fundamentals',
      expertName: 'Marcus Rodriguez',
      expertBio: 'VC Partner at TechStars, 50+ investments',
      videoUrl: '#',
      transcript: 'Available',
      duration: '52 min',
      category: 'funding',
      rating: 4.8,
      views: 2890,
      description: 'Learn the ins and outs of raising seed and Series A funding from an experienced VC partner.',
      keyTopics: ['Pitch Decks', 'Valuation', 'Due Diligence', 'Term Sheets'],
      thumbnail: 'https://via.placeholder.com/320x180/10B981/FFFFFF?text=Fundraising'
    },
    {
      id: 3,
      title: 'Growth Hacking for Startups',
      expertName: 'Alex Kim',
      expertBio: 'Growth Engineer at Notion, scaled from 0 to 10M users',
      videoUrl: '#',
      transcript: 'Available',
      duration: '38 min',
      category: 'marketing',
      rating: 4.7,
      views: 4120,
      description: 'Discover proven growth hacking strategies that helped scale some of the fastest-growing startups.',
      keyTopics: ['User Acquisition', 'Viral Loops', 'A/B Testing', 'Retention'],
      thumbnail: 'https://via.placeholder.com/320x180/8B5CF6/FFFFFF?text=Growth+Hacking'
    },
    {
      id: 4,
      title: 'Building High-Performance Teams',
      expertName: 'Jennifer Walsh',
      expertBio: 'Former VP Engineering at Uber, Team Building Expert',
      videoUrl: '#',
      transcript: 'Available',
      duration: '41 min',
      category: 'operations',
      rating: 4.6,
      views: 1870,
      description: 'Learn how to recruit, manage, and scale high-performing teams in fast-growing startups.',
      keyTopics: ['Hiring', 'Culture', 'Remote Work', 'Performance Management'],
      thumbnail: 'https://via.placeholder.com/320x180/F59E0B/FFFFFF?text=Team+Building'
    },
    {
      id: 5,
      title: 'Customer Development Strategy',
      expertName: 'David Park',
      expertBio: 'Lean Startup Mentor, 15+ years in product',
      videoUrl: '#',
      transcript: 'Available',
      duration: '36 min',
      category: 'strategy',
      rating: 4.8,
      views: 2650,
      description: 'Master the art of customer development to build products that people actually want and need.',
      keyTopics: ['Customer Interviews', 'Problem Validation', 'Market Research', 'Pivot Strategies'],
      thumbnail: 'https://via.placeholder.com/320x180/EF4444/FFFFFF?text=Customer+Development'
    }
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: 'Live Q&A: Scaling Your Startup',
      date: '2024-01-15',
      time: '2:00 PM PST',
      expert: 'Sarah Chen',
      attendees: 127,
      type: 'Live Session'
    },
    {
      id: 2,
      title: 'Workshop: Pitch Deck Masterclass',
      date: '2024-01-18',
      time: '10:00 AM PST',
      expert: 'Marcus Rodriguez',
      attendees: 89,
      type: 'Workshop'
    }
  ]

  const filteredSessions = selectedCategory === 'all' 
    ? coachingSessions 
    : coachingSessions.filter(session => session.category === selectedCategory)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-4">Expert Coaching</h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Learn from experienced founders and operators who've been where you are. 
          Get practical, actionable advice for your startup journey.
        </p>
      </div>

      {/* Live Events */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-red-100 rounded-lg">
            <Calendar className="w-6 h-6 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-text-primary">Upcoming Live Events</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-card transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full mb-2">
                    {event.type}
                  </span>
                  <h3 className="font-semibold text-text-primary">{event.title}</h3>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-text-secondary mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(event.date).toLocaleDateString()} at {event.time}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {event.attendees} registered
                </div>
                <div className="font-medium text-text-primary">with {event.expert}</div>
              </div>
              
              <button className="btn-primary w-full text-sm">
                Register Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Filter */}
      <div className="card">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Coaching Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSessions.map((session) => (
          <div key={session.id} className="feature-card">
            {/* Thumbnail */}
            <div className="relative mb-4 overflow-hidden rounded-lg">
              <img
                src={session.thumbnail}
                alt={session.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <button className="bg-white text-text-primary p-3 rounded-full">
                  <Play className="w-6 h-6" />
                </button>
              </div>
              <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white text-sm px-2 py-1 rounded">
                {session.duration}
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">{session.title}</h3>
                <p className="text-text-secondary text-sm">{session.description}</p>
              </div>

              {/* Expert Info */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {session.expertName.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-text-primary">{session.expertName}</div>
                  <div className="text-xs text-text-secondary">{session.expertBio}</div>
                </div>
              </div>

              {/* Key Topics */}
              <div>
                <div className="text-sm font-medium text-text-primary mb-2">Key Topics:</div>
                <div className="flex flex-wrap gap-2">
                  {session.keyTopics.map((topic, index) => (
                    <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats & Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-4 text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500" />
                    {session.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {session.views.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    {session.transcript}
                  </span>
                </div>
                <button className="btn-primary text-sm py-2 px-4">
                  Watch Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Ask Expert CTA */}
      <div className="card bg-gradient-to-r from-accent to-orange-500 text-white">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/20 rounded-full">
              <MessageCircle className="w-8 h-8" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-4">Have a Specific Question?</h2>
          <p className="text-orange-100 mb-6">
            Submit your startup questions and get personalized video responses from our expert network.
          </p>
          <button className="bg-white text-accent px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors flex items-center gap-2 mx-auto">
            <Zap className="w-5 h-5" />
            Ask an Expert
          </button>
        </div>
      </div>
    </div>
  )
}

export default Coaching