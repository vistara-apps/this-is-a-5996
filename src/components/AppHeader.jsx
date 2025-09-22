import React from 'react'
import { Home, Camera, Palette } from 'lucide-react'

const AppHeader = () => {
  return (
    <header className="bg-surface shadow-card px-4 py-3 border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">AR Decorator Pro</h1>
            <p className="text-sm text-gray-600">Visualize your dream home, instantly</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="hidden sm:flex items-center space-x-1 text-sm text-gray-600">
            <Camera className="w-4 h-4" />
            <span>Point camera at room</span>
          </div>
          <button className="bg-accent text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-accent/90 transition-colors">
            Go Pro
          </button>
        </div>
      </div>
    </header>
  )
}

export default AppHeader