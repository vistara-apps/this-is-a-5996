import React from 'react'
import { ExternalLink } from 'lucide-react'

const FurnitureCatalog = ({ items, onItemSelect, selectedItem }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Furniture Catalog</h3>
      
      <div className="grid grid-cols-1 gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`border rounded-lg p-3 cursor-pointer transition-all ${
              selectedItem?.id === item.id
                ? 'border-primary bg-primary/5 shadow-md'
                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
            }`}
            onClick={() => onItemSelect(item)}
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center">
                <span className="text-2xl">{item.emoji}</span>
              </div>
              
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{item.name}</h4>
                <p className="text-sm text-gray-600">{item.description}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-lg font-semibold text-gray-900">{item.price}</span>
                  {selectedItem?.id === item.id && (
                    <span className="text-xs bg-primary text-white px-2 py-1 rounded">
                      Selected
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            {selectedItem?.id === item.id && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <button className="w-full bg-accent text-white py-2 px-3 rounded-md text-sm font-medium hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2">
                  <ExternalLink className="w-4 h-4" />
                  <span>View at {item.retailer}</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default FurnitureCatalog