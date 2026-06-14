import { useState } from 'react'
import Timeline from '../components/Timeline'
import MapView from '../components/MapView'
import DashboardComponent from '../components/Dashboard'
import '../styles/HomePage.css'

function HomePage() {
  const [selectedCamera, setSelectedCamera] = useState<any>(null)

  return (
    <div className="home-page">
      <DashboardComponent
        title="Dashboard"
        subtitle="Welcome back! Here's your system overview"
        stats={[
          { label: 'Total Persons', value: 2543, change: '+12%', icon: '👥', color: '#00d4ff' },
          { label: 'Active Cameras', value: 48, change: '+5', icon: '📹', color: '#4caf50' },
          { label: 'Recognitions Today', value: 1834, change: '+23%', icon: '✓', color: '#ff9800' },
          { label: 'Alerts', value: 12, change: '-3', icon: '⚠️', color: '#f44336' },
        ]}
      />

      <div className="home-content-grid">
        <div className="home-section timeline-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
            <a href="/reports" className="view-all-link">View All →</a>
          </div>
          <Timeline compact={true} />
        </div>

        <div className="home-section map-section">
          <div className="section-header">
            <h2>Camera Locations</h2>
          </div>
          <MapView onCameraSelect={setSelectedCamera} />
          {selectedCamera && (
            <div className="selected-camera-info">
              <h4>Selected: {selectedCamera.name}</h4>
              <p>Status: {selectedCamera.status}</p>
            </div>
          )}
        </div>
      </div>

      <div className="home-quick-access">
        <h2>Quick Actions</h2>
        <div className="quick-action-grid">
          <a href="/persons" className="quick-action-card">
            <div className="action-icon">👤</div>
            <div className="action-text">Manage Persons</div>
          </a>
          <a href="/monitoring" className="quick-action-card">
            <div className="action-icon">📹</div>
            <div className="action-text">Monitor Cameras</div>
          </a>
          <a href="/reports" className="quick-action-card">
            <div className="action-icon">📊</div>
            <div className="action-text">View Reports</div>
          </a>
          <a href="#settings" className="quick-action-card">
            <div className="action-icon">⚙️</div>
            <div className="action-text">Settings</div>
          </a>
        </div>
      </div>
    </div>
  )
}

export default HomePage
