import { useState } from 'react'
import '../styles/Monitoring.css'

interface Camera {
  id: number
  name: string
  location: string
  status: 'online' | 'offline' | 'error'
  resolution: string
  fps: number
  detections: number
}

function Monitoring() {
  const [cameras, setCameras] = useState<Camera[]>([
    { id: 1, name: 'Main Entrance', location: 'Building A', status: 'online', resolution: '1920x1080', fps: 30, detections: 145 },
    { id: 2, name: 'Lobby', location: 'Building B', status: 'online', resolution: '1920x1080', fps: 30, detections: 89 },
    { id: 3, name: 'Parking Lot', location: 'Outdoor', status: 'online', resolution: '2560x1920', fps: 25, detections: 234 },
    { id: 4, name: 'Conference Room', location: 'Floor 3', status: 'offline', resolution: '1280x720', fps: 30, detections: 0 },
    { id: 5, name: 'Server Room', location: 'Floor 1', status: 'online', resolution: '1920x1080', fps: 30, detections: 12 },
  ])

  const [isAddingCamera, setIsAddingCamera] = useState(false)
  const [formData, setFormData] = useState({ name: '', location: '', resolution: '1920x1080', fps: 30 })

  const handleAddCamera = () => {
    if (formData.name.trim()) {
      const newCamera: Camera = {
        id: Math.max(...cameras.map(c => c.id)) + 1,
        ...formData,
        status: 'offline',
        detections: 0
      }
      setCameras([...cameras, newCamera])
      setFormData({ name: '', location: '', resolution: '1920x1080', fps: 30 })
      setIsAddingCamera(false)
    }
  }

  const handleDeleteCamera = (id: number) => {
    setCameras(cameras.filter(c => c.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return '#4caf50'
      case 'offline': return '#999'
      case 'error': return '#f44336'
      default: return '#999'
    }
  }

  return (
    <div className="monitoring">
      <div className="monitoring-header">
        <h1>Camera Monitoring</h1>
        <button className="add-camera-btn" onClick={() => setIsAddingCamera(!isAddingCamera)}>
          {isAddingCamera ? '✕ Cancel' : '+ Add Camera'}
        </button>
      </div>

      {isAddingCamera && (
        <div className="add-camera-form">
          <div className="form-group">
            <label>Camera Name</label>
            <input
              type="text"
              placeholder="e.g., Main Entrance"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              placeholder="e.g., Building A"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Resolution</label>
            <select value={formData.resolution} onChange={(e) => setFormData({ ...formData, resolution: e.target.value })}>
              <option value="1280x720">1280x720</option>
              <option value="1920x1080">1920x1080</option>
              <option value="2560x1920">2560x1920</option>
            </select>
          </div>
          <div className="form-group">
            <label>FPS</label>
            <input
              type="number"
              min="15"
              max="60"
              value={formData.fps}
              onChange={(e) => setFormData({ ...formData, fps: parseInt(e.target.value) })}
            />
          </div>
          <button className="submit-btn" onClick={handleAddCamera}>Add Camera</button>
        </div>
      )}

      <div className="cameras-grid">
        {cameras.length === 0 ? (
          <div className="no-cameras">
            <p>No cameras configured. Add your first camera to get started!</p>
          </div>
        ) : (
          cameras.map((camera) => (
            <div key={camera.id} className="camera-card">
              <div className="camera-header">
                <h3>{camera.name}</h3>
                <div className="status-indicator" style={{ backgroundColor: getStatusColor(camera.status) }}>
                  {camera.status.charAt(0).toUpperCase() + camera.status.slice(1)}
                </div>
              </div>
              <div className="camera-details">
                <p><strong>Location:</strong> {camera.location}</p>
                <p><strong>Resolution:</strong> {camera.resolution}</p>
                <p><strong>FPS:</strong> {camera.fps}</p>
                <p><strong>Today's Detections:</strong> {camera.detections}</p>
              </div>
              <div className="camera-preview">
                <div className="preview-placeholder">📹 Video Stream</div>
              </div>
              <div className="camera-actions">
                <button className="btn-view">View Stream</button>
                <button className="btn-edit">Settings</button>
                <button className="btn-delete" onClick={() => handleDeleteCamera(camera.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Monitoring
