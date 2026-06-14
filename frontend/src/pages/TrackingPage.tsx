import { useState } from 'react'
import '../styles/TrackingPage.css'

interface UserTracking {
  id: string
  name: string
  totalRecognitions: number
  peakHours: string
  peakHoursCount: number
  frequentCameras: Array<{
    name: string
    ip: string
    count: number
  }>
  movementPath: Array<{
    camera: string
    ip: string
    dateRange: string
  }>
  recognitionTimeline: Array<{
    date: string
    entries: Array<{
      camera: string
      description: string
      timeAgo: string
    }>
  }>
}

const mockUserData: UserTracking = {
  id: 'EST-7341',
  name: 'SOJAN V ANTONY',
  totalRecognitions: 7,
  peakHours: '13:00 - 17:00',
  peakHoursCount: 7,
  frequentCameras: [
    { name: 'CCTV RTSP', ip: '192.168.1.100', count: 1 }
  ],
  movementPath: [
    { camera: 'CCTV RTSP', ip: '192.168.1.100', dateRange: '7 days' }
  ],
  recognitionTimeline: [
    {
      date: '11/21/2025',
      entries: [
        { camera: 'CCTV RTSP', description: 'Camera reached', timeAgo: '1 camera ago' }
      ]
    }
  ]
}

function TrackingPage() {
  const [selectedUser] = useState<UserTracking>(mockUserData)

  return (
    <div className="tracking-page">
      <div className="tracking-header">
        <h1>User Tracking</h1>
        <p className="tracking-subtitle">Track user movements and recognition history across cameras</p>
      </div>

      {selectedUser && (
        <div className="tracking-container">
          {/* User Header */}
          <div className="user-header">
            <div className="user-info-section">
              <h2 className="user-name">{selectedUser.name}</h2>
              <p className="user-id">ID: {selectedUser.id}</p>
            </div>
            <button className="close-btn" type="button">
              ✕ Close
            </button>
          </div>

          {/* Main Content */}
          <div className="tracking-content">
            {/* Left Sidebar */}
            <aside className="tracking-sidebar">
              {/* Total Recognitions */}
              <div className="stat-card">
                <div className="stat-icon">✓</div>
                <p className="stat-label">Total Recognitions</p>
                <p className="stat-value">{selectedUser.totalRecognitions}</p>
              </div>

              {/* Peak Hours */}
              <div className="stat-card">
                <div className="stat-icon">⏰</div>
                <p className="stat-label">Peak Hours</p>
                <p className="stat-time">{selectedUser.peakHours}</p>
                <p className="stat-count">{selectedUser.peakHoursCount}</p>
              </div>

              {/* Frequent Cameras */}
              <div className="stat-card">
                <div className="stat-icon">📷</div>
                <p className="stat-label">Frequent Cameras</p>
                {selectedUser.frequentCameras.map((camera, idx) => (
                  <div key={idx} className="camera-item">
                    <p className="camera-name">{camera.name}</p>
                    <p className="camera-ip">IP {camera.ip}</p>
                    <span className="camera-count">{camera.count} times</span>
                  </div>
                ))}
              </div>

              {/* Movement Path */}
              <div className="stat-card">
                <div className="stat-icon">🗺️</div>
                <p className="stat-label">Movement Path</p>
                {selectedUser.movementPath.map((path, idx) => (
                  <div key={idx} className="path-item">
                    <p className="path-camera">{path.camera}</p>
                    <p className="path-ip">{path.ip}</p>
                    <span className="path-date">{path.dateRange}</span>
                  </div>
                ))}
              </div>
            </aside>

            {/* Right Side - Timeline */}
            <section className="tracking-timeline">
              <h3 className="timeline-title">Recognition Timeline</h3>
              {selectedUser.recognitionTimeline.map((item, idx) => (
                <div key={idx} className="timeline-group">
                  <div className="timeline-date">{item.date}</div>
                  {item.entries.map((entry, entryIdx) => (
                    <div key={entryIdx} className="timeline-entry">
                      <div className="timeline-marker" />
                      <div className="timeline-content">
                        <p className="timeline-camera">{entry.camera}</p>
                        <p className="timeline-description">{entry.description}</p>
                        <span className="timeline-time">{entry.timeAgo}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </section>
          </div>
        </div>
      )}
    </div>
  )
}

export default TrackingPage
