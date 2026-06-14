import '../styles/DashboardComponent.css'
import type { ReactNode } from 'react'

interface StatCard {
  label: string
  value: number | string
  change: string
  icon: string
  color?: string
}

interface DashboardComponentProps {
  title?: string
  subtitle?: string
  stats?: StatCard[]
  children?: ReactNode
}

function DashboardComponent({ title = 'Dashboard', subtitle = 'System Overview', stats, children }: DashboardComponentProps) {
  const defaultStats: StatCard[] = [
    { label: 'Total Persons', value: 2543, change: '+12%', icon: '👥', color: '#00d4ff' },
    { label: 'Active Cameras', value: 48, change: '+5', icon: '📹', color: '#4caf50' },
    { label: 'Recognitions Today', value: 1834, change: '+23%', icon: '✓', color: '#ff9800' },
    { label: 'Alerts', value: 12, change: '-3', icon: '⚠️', color: '#f44336' },
  ]

  const displayStats = stats || defaultStats

  return (
    <div className="dashboard-component">
      <div className="dashboard-header">
        <div className="dashboard-title-section">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>

      <div className="stats-grid-component">
        {displayStats.map((stat, index) => (
          <div key={index} className="stat-card-component" style={{ borderTopColor: stat.color }}>
            <div className="stat-icon-component" style={{ color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-info">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value-component">{stat.value}</div>
              <div className="stat-change" style={{ color: stat.change.startsWith('+') ? '#4caf50' : '#f44336' }}>
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {children && <div className="dashboard-content">{children}</div>}
    </div>
  )
}

export default DashboardComponent
