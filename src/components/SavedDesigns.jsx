import React from 'react'
import { Trash2, Eye, Share } from 'lucide-react'

const SavedDesigns = ({ designs, onDeleteDesign, onLoadDesign }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleShare = (design) => {
    if (navigator.share) {
      navigator.share({
        title: 'My AR Design',
        text: `Check out my ${design.type} design in AR Decorator Pro!`,
        url: window.location.href
      })
    } else {
      // Fallback for browsers without Web Share API
      navigator.clipboard.writeText(window.location.href)
      alert('Design link copied to clipboard!')
    }
  }

  if (designs.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Saved Designs</h3>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Eye className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">No saved designs yet</h4>
          <p className="text-gray-600 text-sm">
            Create and save your AR designs to access them here
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Saved Designs</h3>
        <span className="text-sm text-gray-600">{designs.length} saved</span>
      </div>
      
      <div className="space-y-3">
        {designs.map((design) => (
          <div
            key={design.id}
            className="border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium text-gray-900 capitalize">
                  {design.type} Design
                </h4>
                <p className="text-sm text-gray-600">
                  {design.item?.name || 'Untitled'}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDate(design.createdAt)}
                </p>
              </div>
              
              <div className="flex space-x-1">
                <button
                  onClick={() => onLoadDesign(design)}
                  className="p-1 text-gray-400 hover:text-primary transition-colors"
                  title="Load design"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleShare(design)}
                  className="p-1 text-gray-400 hover:text-accent transition-colors"
                  title="Share design"
                >
                  <Share className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDeleteDesign(design.id)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  title="Delete design"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="text-xs text-gray-500">
              {design.type === 'furniture' && design.placedObjects && (
                <span>{design.placedObjects.length} items placed</span>
              )}
              {design.type === 'paint' && design.wallColor && (
                <div className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded border border-gray-300"
                    style={{ backgroundColor: design.wallColor }}
                  ></div>
                  <span>Wall color: {design.wallColor}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SavedDesigns