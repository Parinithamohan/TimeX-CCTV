import '../styles/MapView.css'

interface CameraLocation {
  id: number
  name: string
  latitude: number
  longitude: number
  status: 'online' | 'offline' | 'error'
  detections: number
  lastActivity: string
}

interface MapViewProps {
  cameras?: CameraLocation[]
  onCameraSelect?: (camera: CameraLocation) => void
}

function MapView({ cameras, onCameraSelect }: MapViewProps) {
  const defaultCameras: CameraLocation[] = [
    { id: 1, name: 'Main Entrance', latitude: 40.7128, longitude: -74.006, status: 'online', detections: 145, lastActivity: '2 min ago' },
    { id: 2, name: 'Lobby', latitude: 40.713, longitude: -74.008, status: 'online', detections: 89, lastActivity: '5 min ago' },
    { id: 3, name: 'Parking Lot', latitude: 40.712, longitude: -74.004, status: 'online', detections: 234, lastActivity: '1 min ago' },
    { id: 4, name: 'Conference Room', latitude: 40.714, longitude: -74.010, status: 'offline', detections: 0, lastActivity: 'offline' },
    { id: 5, name: 'Server Room', latitude: 40.711, longitude: -74.005, status: 'online', detections: 12, lastActivity: '30 sec ago' },
  ]

  const cameraList = cameras || defaultCameras

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return '#4caf50'
      case 'offline':
        return '#999'
      case 'error':
        return '#f44336'
      default:
        return '#999'
    }
  }

  return (
    <div className="map-view">
      <div className="map-container">
        <div className="map-placeholder">
          <div className="map-header">
            <h3>Camera Locations Map</h3>
            <div className="map-legend">
              <div className="legend-item">
                <div className="legend-indicator online"></div>
                <span>Online</span>
              </div>
              <div className="legend-item">
                <div className="legend-indicator offline"></div>
                <span>Offline</span>
              </div>
              <div className="legend-item">
                <div className="legend-indicator error"></div>
                <span>Error</span>
              </div>
            </div>
          </div>

          <svg className="map-svg" viewBox="0 0 800 600">
            {/* Grid Background */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f0f0f0" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="800" height="600" fill="url(#grid)" />

            {/* Camera Markers */}
            {cameraList.map((camera) => {
              const x = (camera.longitude + 74.015) * 200 // Scale to fit SVG
              const y = (40.715 - camera.latitude) * 300 + 100
              return (
                <g key={camera.id} className="camera-marker-group" onClick={() => onCameraSelect?.(camera)}>
                  <circle cx={x} cy={y} r="15" fill={getStatusColor(camera.status)} opacity="0.3" />
                  <circle cx={x} cy={y} r="8" fill={getStatusColor(camera.status)} />
                  {camera.status === 'online' && <circle cx={x} cy={y} r="8" fill="none" stroke={getStatusColor(camera.status)} strokeWidth="2" className="pulse" />}
                  <text x={x} y={y + 25} textAnchor="middle" className="camera-label" fontSize="12" fill="#333">
                    {camera.name}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      <div className="camera-list-panel">
        <h3>Cameras ({cameraList.length})</h3>
        <div className="camera-items">
          {cameraList.map((camera) => (
            <div
              key={camera.id}
              className="camera-item"
              onClick={() => onCameraSelect?.(camera)}
              style={{ borderLeftColor: getStatusColor(camera.status) }}
            >
              <div className="camera-status-dot" style={{ backgroundColor: getStatusColor(camera.status) }}></div>
              <div className="camera-info">
                <div className="camera-name">{camera.name}</div>
                <div className="camera-stats">
                  <span>Detections: {camera.detections}</span>
                  <span>Last: {camera.lastActivity}</span>
                </div>
              </div>
              <div className="camera-status-text">{camera.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MapView
