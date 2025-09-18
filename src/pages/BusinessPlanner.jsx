import React, { useState } from 'react'
import { FileText, Lightbulb, Users, DollarSign, Target, Zap, Save } from 'lucide-react'
import { useUser } from '../context/UserContext'

const BusinessPlanner = () => {
  const { addProject, updateProject, projects } = useUser()
  const [currentProject, setCurrentProject] = useState(
    projects[0] || {
      projectName: '',
      businessPlan: {
        idea: '',
        targetMarket: '',
        valueProposition: '',
        monetization: ''
      }
    }
  )

  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      title: 'Business Idea',
      icon: Lightbulb,
      description: 'What problem are you solving?',
      field: 'idea',
      placeholder: 'Describe your business idea and the problem it solves...'
    },
    {
      title: 'Target Market',
      icon: Users,
      description: 'Who are your customers?',
      field: 'targetMarket',
      placeholder: 'Define your target audience, demographics, and market size...'
    },
    {
      title: 'Value Proposition',
      icon: Target,
      description: 'What makes you unique?',
      field: 'valueProposition',
      placeholder: 'Explain what sets your solution apart from competitors...'
    },
    {
      title: 'Monetization',
      icon: DollarSign,
      description: 'How will you make money?',
      field: 'monetization',
      placeholder: 'Describe your revenue model and pricing strategy...'
    }
  ]

  const handleInputChange = (field, value) => {
    if (field === 'projectName') {
      setCurrentProject(prev => ({ ...prev, projectName: value }))
    } else {
      setCurrentProject(prev => ({
        ...prev,
        businessPlan: { ...prev.businessPlan, [field]: value }
      }))
    }
  }

  const handleSave = () => {
    if (currentProject.projectId) {
      updateProject(currentProject.projectId, currentProject)
    } else {
      addProject(currentProject)
    }
    alert('Project saved successfully!')
  }

  const generateAISuggestion = (field) => {
    const suggestions = {
      idea: "Consider focusing on a specific pain point that affects your target audience daily. Think about automation, efficiency, or cost savings.",
      targetMarket: "Define your ideal customer profile (ICP) with specific demographics, behaviors, and characteristics. Consider market size and accessibility.",
      valueProposition: "Focus on the unique benefits you provide. What outcome or transformation do customers experience? Why choose you over alternatives?",
      monetization: "Consider subscription models for recurring revenue, freemium for user acquisition, or marketplace models for network effects."
    }
    
    alert(`AI Suggestion: ${suggestions[field]}`)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-4">Business Planner</h1>
        <p className="text-text-secondary">
          Create a clear, actionable roadmap for your business with AI-powered guidance
        </p>
      </div>

      {/* Project Name */}
      <div className="card">
        <label className="block text-sm font-medium text-text-primary mb-2">
          Project Name
        </label>
        <input
          type="text"
          value={currentProject.projectName}
          onChange={(e) => handleInputChange('projectName', e.target.value)}
          placeholder="Enter your project name..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* Progress Steps */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Step Navigation */}
          <div className="lg:w-1/3">
            <h2 className="text-lg font-semibold text-text-primary mb-4">Planning Steps</h2>
            <div className="space-y-2">
              {steps.map((step, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    activeStep === index
                      ? 'bg-primary text-white'
                      : 'bg-gray-50 text-text-secondary hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <step.icon className="w-5 h-5" />
                    <div>
                      <div className="font-medium">{step.title}</div>
                      <div className="text-xs opacity-75">{step.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="lg:w-2/3">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary rounded-lg">
                  <steps[activeStep].icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text-primary">
                    {steps[activeStep].title}
                  </h3>
                  <p className="text-text-secondary">{steps[activeStep].description}</p>
                </div>
              </div>

              <div className="space-y-4">
                <textarea
                  value={currentProject.businessPlan[steps[activeStep].field]}
                  onChange={(e) => handleInputChange(steps[activeStep].field, e.target.value)}
                  placeholder={steps[activeStep].placeholder}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />

                <button
                  onClick={() => generateAISuggestion(steps[activeStep].field)}
                  className="flex items-center gap-2 px-4 py-2 text-accent border border-accent rounded-lg hover:bg-accent hover:text-white transition-colors"
                >
                  <Zap className="w-4 h-4" />
                  Get AI Suggestion
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {activeStep < steps.length - 1 ? (
                <button
                  onClick={() => setActiveStep(activeStep + 1)}
                  className="btn-primary"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Plan
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Plan Summary */}
      {currentProject.projectName && (
        <div className="card">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Plan Summary</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-text-primary">Project: {currentProject.projectName}</h3>
            </div>
            {steps.map((step, index) => (
              <div key={index} className="border-l-4 border-primary pl-4">
                <h4 className="font-medium text-text-primary flex items-center gap-2">
                  <step.icon className="w-4 h-4" />
                  {step.title}
                </h4>
                <p className="text-text-secondary text-sm mt-1">
                  {currentProject.businessPlan[step.field] || 'Not completed yet'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default BusinessPlanner