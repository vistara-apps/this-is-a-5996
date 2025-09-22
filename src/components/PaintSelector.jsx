import React from 'react'
import { Check, ExternalLink } from 'lucide-react'

const PaintSelector = ({ colors, onColorSelect, selectedColor }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Paint Colors</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {colors.map((color) => (
          <div
            key={color.id}
            className={`border rounded-lg p-3 cursor-pointer transition-all ${
              selectedColor?.id === color.id
                ? 'border-primary shadow-md ring-2 ring-primary/20'
                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
            }`}
            onClick={() => onColorSelect(color)}
          >
            <div className="space-y-2">
              <div
                className="w-full h-16 rounded-md border border-gray-200"
                style={{ backgroundColor: color.color }}
              ></div>
              
              <div>
                <h4 className="font-medium text-gray-900 text-sm">{color.name}</h4>
                <p className="text-xs text-gray-600">{color.brand}</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{color.price}</p>
              </div>
              
              {selectedColor?.id === color.id && (
                <div className="flex items-center justify-center">
                  <div className="bg-primary text-white p-1 rounded-full">
                    <Check className="w-3 h-3" />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedColor && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Selected: {selectedColor.name}</h4>
          <button className="w-full bg-accent text-white py-2 px-3 rounded-md text-sm font-medium hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2">
            <ExternalLink className="w-4 h-4" />
            <span>Buy at {selectedColor.retailer}</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default PaintSelector