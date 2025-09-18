import React from 'react'
import { Link } from 'react-router-dom'
import { Menu, Rocket, Crown, User } from 'lucide-react'
import { useUser } from '../context/UserContext'

const Header = ({ onMenuClick }) => {
  const { user } = useUser()

  return (
    <header className="bg-surface shadow-card border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-md"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <Rocket className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-text-primary">IgniteLaunch</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-accent/10 px-3 py-1 rounded-full">
            <Crown className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">{user.subscriptionTier}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="hidden sm:block text-sm font-medium text-text-primary">
              {user.name}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header