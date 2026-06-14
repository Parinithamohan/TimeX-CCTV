import { useState } from 'react'
import '../styles/LiveMonitor.css'

interface Recognition {
  id: string
  personId: string
  cameraId: string
  timestamp: string
  matchPercentage: number
  imageUrl?: string
}

interface Camera {
  id: string
  name: string
  ipAddress: string
}

function LiveMonitor() {
  const [cameras, setCameras] = useState<Camera[]>([
    { id: 'CAM01', name: 'demo', ipAddress: '192.168.1.100' }
  ])

  const [recognitions] = useState<Recognition[]>([
    { id: '1', personId: 'EMP001', cameraId: 'CAM01', timestamp: '16:45:57', matchPercentage: 66, imageUrl: 'https://via.placeholder.com/80x80?text=EMP001' },
    { id: '2', personId: 'EMP001', cameraId: 'CAM01', timestamp: '16:45:48', matchPercentage: 67, imageUrl: 'https://via.placeholder.com/80x80?text=EMP001' },
    { id: '3', personId: 'EMP001', cameraId: 'CAM01', timestamp: '16:45:26', matchPercentage: 67, imageUrl: 'https://via.placeholder.com/80x80?text=EMP001' },
    { id: '4', personId: 'EMP001', cameraId: 'CAM01', timestamp: '16:45:11', matchPercentage: 67, imageUrl: 'https://via.placeholder.com/80x80?text=EMP001' },
    { id: '5', personId: 'EMP001', cameraId: 'CAM01', timestamp: '16:45:02', matchPercentage: 70, imageUrl: 'https://via.placeholder.com/80x80?text=EMP001' },
    { id: '6', personId: 'EMP001', cameraId: 'CAM01', timestamp: '16:44:41', matchPercentage: 67, imageUrl: 'https://via.placeholder.com/80x80?text=EMP001' }
  ])

  const [selectedCamera] = useState<Camera>(cameras[0])
  const [isAddingCamera, setIsAddingCamera] = useState(false)
  const [newCameraName, setNewCameraName] = useState('')
  const [newCameraIp, setNewCameraIp] = useState('')

  const handleAddCamera = () => {
    if (newCameraName.trim() && newCameraIp.trim()) {
      const newCamera: Camera = {
        id: `CAM${String(cameras.length + 1).padStart(2, '0')}`,
        name: newCameraName,
        ipAddress: newCameraIp
      }
      setCameras([...cameras, newCamera])
      setNewCameraName('')
      setNewCameraIp('')
      setIsAddingCamera(false)
    }
  }

  return (
    <div className="live-monitor-page">
      {/* Header */}
      <div className="monitor-header">
        <div className="monitor-title">
          <h1>Live Monitor</h1>
          <p className="monitor-subtitle">{cameras.length} camera(s) configured</p>
        </div>
        <button className="btn-add-camera" onClick={() => setIsAddingCamera(true)}>
          <span>+</span> Add Camera
        </button>
      </div>

      {/* Add Camera Modal */}
      {isAddingCamera && (
        <div className="modal-overlay" onClick={() => setIsAddingCamera(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Camera</h2>
            <div className="form-group">
              <label>Camera Name</label>
              <input
                type="text"
                value={newCameraName}
                onChange={(e) => setNewCameraName(e.target.value)}
                placeholder="e.g., demo"
              />
            </div>
            <div className="form-group">
              <label>Camera IP Address</label>
              <input
                type="text"
                value={newCameraIp}
                onChange={(e) => setNewCameraIp(e.target.value)}
                placeholder="e.g., 192.168.1.100"
              />
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setIsAddingCamera(false)}>Cancel</button>
              <button className="btn-confirm" onClick={handleAddCamera}>Add Camera</button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="monitor-content">
        {/* Camera Feed */}
        <div className="camera-feed-section">
          <div className="camera-header">
            <div className="camera-info">
              <h3 className="camera-name">{selectedCamera.name}</h3>
              <p className="camera-id">{selectedCamera.id}</p>
            </div>
            <div className="camera-controls">
              <button className="control-btn">⊗</button>
              <button className="control-btn">⊕</button>
            </div>
          </div>
          
          {/* Demo Feed Area */}
          <div className="camera-feed">
            <div className="feed-placeholder">
              <p>Camera Feed - Live Preview</p>
              <p className="feed-hint">Connected to {selectedCamera.ipAddress}</p>
            </div>
          </div>

          {/* Camera List */}
          <div className="camera-list">
            <p className="camera-list-label">● test</p>
          </div>
        </div>

        {/* Recent Recognitions Panel */}
        <div className="recognitions-panel">
          <div className="recognitions-header">
            <h3>
              <span className="recognition-icon">👁️</span> Recent Recognitions
            </h3>
            <div className="recognition-badge">{recognitions.length}</div>
          </div>

          <div className="recognitions-list">
            {recognitions.map((recognition) => (
              <div key={recognition.id} className="recognition-item">
                <div className="recognition-image">
                  <div className="image-placeholder">{recognition.personId}</div>
                </div>
                <div className="recognition-info">
                  <h4>{recognition.personId}</h4>
                  <p className="recognition-camera">{recognition.cameraId}</p>
                  <p className="recognition-timestamp">{recognition.timestamp}</p>
                  <p className="recognition-match">{recognition.matchPercentage}% match</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LiveMonitor
