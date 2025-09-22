import React, { useState, useEffect } from 'react'
import AppHeader from './components/AppHeader'
import ARViewer from './components/ARViewer'
import ControlPanel from './components/ControlPanel'
import FurnitureCatalog from './components/FurnitureCatalog'
import PaintSelector from './components/PaintSelector'
import SavedDesigns from './components/SavedDesigns'
import { furnitureData, paintColors } from './data/catalogData'

function App() {
  const [currentMode, setCurrentMode] = useState('furniture') // 'furniture', 'paint', 'designs'
  const [selectedItem, setSelectedItem] = useState(null)
  const [savedDesigns, setSavedDesigns] = useState([])
  const [arActive, setArActive] = useState(false)

  // Load saved designs from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('arDecorator_savedDesigns')
    if (saved) {
      setSavedDesigns(JSON.parse(saved))
    }
  }, [])

  // Save designs to localStorage
  useEffect(() => {
    localStorage.setItem('arDecorator_savedDesigns', JSON.stringify(savedDesigns))
  }, [savedDesigns])

  const handleSaveDesign = (design) => {
    const newDesign = {
      id: Date.now(),
      ...design,
      createdAt: new Date().toISOString()
    }
    setSavedDesigns(prev => [...prev, newDesign])
  }

  const handleDeleteDesign = (designId) => {
    setSavedDesigns(prev => prev.filter(design => design.id !== designId))
  }

  const handleItemSelect = (item) => {
    setSelectedItem(item)
    if (currentMode === 'furniture') {
      setArActive(true)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <AppHeader />
      
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Main AR Viewer */}
        <div className="flex-1 relative">
          <ARViewer 
            mode={currentMode}
            selectedItem={selectedItem}
            active={arActive}
            onSaveDesign={handleSaveDesign}
          />
        </div>

        {/* Control Panel */}
        <div className="w-full lg:w-80 bg-surface shadow-card">
          <ControlPanel 
            currentMode={currentMode}
            onModeChange={setCurrentMode}
          />
          
          <div className="p-4">
            {currentMode === 'furniture' && (
              <FurnitureCatalog 
                items={furnitureData}
                onItemSelect={handleItemSelect}
                selectedItem={selectedItem}
              />
            )}
            
            {currentMode === 'paint' && (
              <PaintSelector 
                colors={paintColors}
                onColorSelect={handleItemSelect}
                selectedColor={selectedItem}
              />
            )}
            
            {currentMode === 'designs' && (
              <SavedDesigns 
                designs={savedDesigns}
                onDeleteDesign={handleDeleteDesign}
                onLoadDesign={(design) => {
                  setSelectedItem(design.item)
                  setCurrentMode(design.type)
                  setArActive(true)
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App