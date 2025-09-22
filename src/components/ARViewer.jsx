import React, { useEffect, useRef, useState } from 'react'
import { Save, RotateCcw, Move, ZoomIn, ZoomOut } from 'lucide-react'

const ARViewer = ({ mode, selectedItem, active, onSaveDesign }) => {
  const sceneRef = useRef(null)
  const [isARSupported, setIsARSupported] = useState(false)
  const [placedObjects, setPlacedObjects] = useState([])
  const [wallColor, setWallColor] = useState('#ffffff')

  useEffect(() => {
    // Check for WebXR support
    if (navigator.xr) {
      navigator.xr.isSessionSupported('immersive-ar').then((supported) => {
        setIsARSupported(supported)
      })
    }
  }, [])

  useEffect(() => {
    if (mode === 'paint' && selectedItem) {
      setWallColor(selectedItem.color)
    }
  }, [mode, selectedItem])

  const handlePlaceObject = () => {
    if (selectedItem && mode === 'furniture') {
      const newObject = {
        id: Date.now(),
        ...selectedItem,
        position: '0 0.5 -3',
        rotation: '0 0 0'
      }
      setPlacedObjects(prev => [...prev, newObject])
    }
  }

  const handleSave = () => {
    const design = {
      type: mode,
      item: selectedItem,
      placedObjects: mode === 'furniture' ? placedObjects : [],
      wallColor: mode === 'paint' ? wallColor : null
    }
    onSaveDesign(design)
  }

  const handleReset = () => {
    setPlacedObjects([])
    setWallColor('#ffffff')
  }

  if (!active) {
    return (
      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Move className="w-12 h-12 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Ready to Start Decorating</h3>
          <p className="text-gray-600 mb-4">Select furniture or paint color to begin</p>
          <div className="space-y-2 text-sm text-gray-500">
            <p>• Point camera at a flat surface</p>
            <p>• Tap to place furniture</p>
            <p>• Move and rotate objects</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full bg-black">
      {/* A-Frame AR Scene */}
      <a-scene
        ref={sceneRef}
        embedded
        style={{ width: '100%', height: '100%' }}
        vr-mode-ui="enabled: false"
        device-orientation-permission-ui="enabled: false"
        arjs="sourceType: webcam; debugUIEnabled: false; detectionMode: mono_and_matrix; matrixCodeType: 3x3;"
      >
        {/* Assets */}
        <a-assets>
          <a-box id="chairModel" color="#8B4513" width="1" height="1" depth="1"></a-box>
          <a-box id="sofaModel" color="#654321" width="2" height="0.8" depth="1"></a-box>
          <a-box id="tableModel" color="#DEB887" width="1.5" height="0.8" depth="0.8"></a-box>
        </a-assets>

        {/* Lighting */}
        <a-light type="ambient" color="#404040"></a-light>
        <a-light type="directional" color="#ffffff" position="1 1 1"></a-light>

        {/* Camera */}
        <a-entity id="cameraRig">
          <a-camera
            id="camera"
            cursor="rayOrigin: mouse"
            raycaster="objects: .clickable"
          ></a-camera>
        </a-entity>

        {/* Marker for AR tracking */}
        <a-marker preset="hiro" id="animatedMarker">
          {/* Ground plane */}
          <a-plane 
            position="0 0 0" 
            rotation="-90 0 0" 
            width="4" 
            height="4" 
            color={mode === 'paint' ? wallColor : '#cccccc'}
            transparent="true"
            opacity="0.8"
          ></a-plane>

          {/* Placed furniture objects */}
          {placedObjects.map((obj) => (
            <a-entity
              key={obj.id}
              position={obj.position}
              rotation={obj.rotation}
            >
              {obj.type === 'chair' && (
                <a-box color="#8B4513" width="0.5" height="1" depth="0.5"></a-box>
              )}
              {obj.type === 'sofa' && (
                <a-box color="#654321" width="2" height="0.8" depth="1"></a-box>
              )}
              {obj.type === 'table' && (
                <a-box color="#DEB887" width="1.5" height="0.8" depth="0.8"></a-box>
              )}
            </a-entity>
          ))}

          {/* Selected item preview */}
          {selectedItem && mode === 'furniture' && (
            <a-entity position="0 0.5 0" animation="property: rotation; to: 0 360 0; loop: true; dur: 10000">
              {selectedItem.type === 'chair' && (
                <a-box color="#8B4513" width="0.5" height="1" depth="0.5" opacity="0.7"></a-box>
              )}
              {selectedItem.type === 'sofa' && (
                <a-box color="#654321" width="2" height="0.8" depth="1" opacity="0.7"></a-box>
              )}
              {selectedItem.type === 'table' && (
                <a-box color="#DEB887" width="1.5" height="0.8" depth="0.8" opacity="0.7"></a-box>
              )}
            </a-entity>
          )}
        </a-marker>

        {/* Camera video background */}
        <a-entity camera-static></a-entity>
      </a-scene>

      {/* AR Controls Overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
        <div className="bg-black/70 text-white px-3 py-2 rounded-md text-sm">
          {mode === 'furniture' && selectedItem && `Selected: ${selectedItem.name}`}
          {mode === 'paint' && selectedItem && `Paint: ${selectedItem.name}`}
          {!selectedItem && 'Select an item from the panel'}
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={handleReset}
            className="bg-black/70 text-white p-2 rounded-md hover:bg-black/80 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            onClick={handleSave}
            className="bg-accent text-white p-2 rounded-md hover:bg-accent/90 transition-colors"
          >
            <Save className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* AR Instructions */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-black/70 text-white px-4 py-3 rounded-md text-center">
          <p className="text-sm mb-2">Point camera at the QR marker to start AR</p>
          {mode === 'furniture' && selectedItem && (
            <button
              onClick={handlePlaceObject}
              className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Tap to Place {selectedItem.name}
            </button>
          )}
          {mode === 'paint' && (
            <p className="text-sm">Point at walls to preview paint color</p>
          )}
        </div>
      </div>

      {/* Fallback for no AR support */}
      {!isARSupported && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg text-center max-w-sm mx-4">
            <h3 className="text-lg font-semibold mb-2">AR Not Supported</h3>
            <p className="text-gray-600 text-sm mb-4">
              Your device doesn't support WebXR. You can still preview items in 3D mode.
            </p>
            <button className="bg-primary text-white px-4 py-2 rounded-md text-sm">
              Continue in 3D Mode
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ARViewer