import '../styles/Dashboard.css'

function Dashboard() {
  const stats = [
    { label: 'Total Persons', value: 2543, change: '+12%', icon: '👥' },
    { label: 'Active Cameras', value: 48, change: '+5', icon: '📹' },
    { label: 'Recognitions Today', value: 1834, change: '+23%', icon: '✓' },
    { label: 'Alerts', value: 12, change: '-3', icon: '⚠️' }
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your system overview</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <h3>{stat.label}</h3>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-change">{stat.change}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="analytics-section">
        <div className="chart-container">
          <h2>Recognition Tracking</h2>
          <div className="chart-placeholder">
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#999' }}>
              📊 Recognition analytics chart will be displayed here
            </div>
          </div>
        </div>

        <div className="recent-activity">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            <div className="activity-item">
              <span className="activity-time">2 minutes ago</span>
              <span className="activity-text">Person identified: John Doe at Camera 5</span>
              <span className="activity-status">✓ Identified</span>
            </div>
            <div className="activity-item">
              <span className="activity-time">8 minutes ago</span>
              <span className="activity-text">Unknown person detected at Camera 2</span>
              <span className="activity-status">⚠️ Alert</span>
            </div>
            <div className="activity-item">
              <span className="activity-time">15 minutes ago</span>
              <span className="activity-text">Person identified: Jane Smith at Camera 1</span>
              <span className="activity-status">✓ Identified</span>
            </div>
            <div className="activity-item">
              <span className="activity-time">22 minutes ago</span>
              <span className="activity-text">Camera 3 came online</span>
              <span className="activity-status">ℹ️ Info</span>
            </div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button className="action-btn">Add New Person</button>
          <button className="action-btn">Configure Camera</button>
          <button className="action-btn">View Reports</button>
          <button className="action-btn">System Settings</button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
