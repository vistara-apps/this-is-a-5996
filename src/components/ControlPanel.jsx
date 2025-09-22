import React from 'react'
import { Sofa, Palette, Heart } from 'lucide-react'

const ControlPanel = ({ currentMode, onModeChange }) => {
  const modes = [
    { id: 'furniture', name: 'Furniture', icon: Sofa },
    { id: 'paint', name: 'Paint', icon: Palette },
    { id: 'designs', name: 'Saved', icon: Heart }
  ]

  return (
    <div className="border-b border-gray-200 bg-surface">
      <div className="flex">
        {modes.map((mode) => {
          const Icon = mode.icon
          return (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-4 px-3 border-b-2 transition-colors ${
                currentMode === mode.id
                  ? 'border-primary text-primary bg-primary/5'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium hidden sm:block">{mode.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ControlPanel