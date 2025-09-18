import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    name: 'Alex Smith',
    email: 'alex@example.com',
    subscriptionTier: 'Pro',
    createdAt: new Date().toISOString()
  })

  const [projects, setProjects] = useState([
    {
      projectId: '1',
      userId: '1',
      projectName: 'EcoMart - Sustainable E-commerce',
      businessPlan: {
        idea: 'Online marketplace for eco-friendly products',
        targetMarket: 'Environmentally conscious consumers aged 25-45',
        valueProposition: 'Curated sustainable products with carbon-neutral delivery',
        monetization: 'Commission-based revenue model'
      },
      launchKitConfigs: ['landing-page', 'email-sequence'],
      createdAt: new Date().toISOString()
    }
  ])

  const addProject = (project) => {
    const newProject = {
      ...project,
      projectId: Date.now().toString(),
      userId: user.userId,
      createdAt: new Date().toISOString()
    }
    setProjects(prev => [...prev, newProject])
    return newProject
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId ? { ...p, ...updates } : p
    ))
  }

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      projects,
      addProject,
      updateProject
    }}>
      {children}
    </UserContext.Provider>
  )
}