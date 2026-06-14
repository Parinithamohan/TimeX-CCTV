import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/MainLayout.css'

interface MainLayoutProps {
  children: ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Dashboard', icon: 'dashboard' },
    { path: '/monitoring', label: 'Camera', icon: 'camera' },
    { path: '/users', label: 'User', icon: 'users' },
    { path: '/matches', label: 'Matches', icon: 'analytics' },
    { path: '/tracking', label: 'Tracking', icon: 'tracking' },
    { path: '/settings', label: 'Settings', icon: 'settings' },
  ]

  const renderIcon = (type: string) => {
    const iconPathMap: Record<string, string> = {
      dashboard: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
      camera: 'M9 2L7.17 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2h-3.17L15 2H9zm3 15a5 5 0 100-10 5 5 0 000 10z',
      users: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zM8 11c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.98 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
      attendance: 'M7 10h5v5H7zM4 4h16v2H4zm0 4h2v12H4zm14 0h2v12h-2zM8 18h8v2H8z',
      analytics: 'M5 9h3v10H5zm5-4h3v14h-3zm5 7h3v7h-3z',
      activity: 'M3 12h4l3-8 4 16 3-8h4',
      tracking: 'M12 2a8 8 0 018 8c0 5.25-8 12-8 12S4 15.25 4 10a8 8 0 018-8zm0 11a3 3 0 100-6 3 3 0 000 6z',
      settings: 'M19.43 12.98l1.77-1.03-1.77-1.03-.4-2.03-2.03-.4L15.97 6.7l-1.03-1.77-1.03 1.77-2.03.4-.4 2.03-1.77 1.03 1.77 1.03.4 2.03 2.03.4 1.03 1.77 1.03-1.77 2.03-.4z',
    }

    return (
      <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d={iconPathMap[type]} />
      </svg>
    )
  }

  const isNavActive = (path: string) => {
    if (path === '/users' && (location.pathname === '/persons' || location.pathname === '/users')) {
      return true
    }
    return location.pathname === path
  }

  return (
    <div className="main-layout">
      <aside className="sidebar">
        <div className="sidebar-header subtle-border">
          <div className="logo">
            <h1>
              Time<span>X</span>
            </h1>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className={`nav-item ${isNavActive(item.path) ? 'active' : ''}`}>
              {renderIcon(item.icon)}
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="api-card">
            <p className="api-title">TimeX</p>
            <p className="api-label">API Logs</p>
            <div className="api-status-row">
              <span className="dot" />
              <span className="api-muted">Realtime attendance tracking</span>
              <span className="api-pill">Connected</span>
            </div>
          </div>

          <div className="refresh-info">
            <input id="autorefresh" type="checkbox" defaultChecked />
            <label htmlFor="autorefresh">Auto-refresh</label>
            <span>7 logs</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header subtle-border">
          <div className="header-actions">
            <span className="timezone">IST (India)</span>
            <button className="icon-btn" type="button" aria-label="Notifications">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 22a2.5 2.5 0 002.45-2h-4.9A2.5 2.5 0 0012 22zm6-6V11a6 6 0 00-5-5.91V4a1 1 0 10-2 0v1.09A6 6 0 006 11v5l-2 2v1h16v-1l-2-2z" />
              </svg>
            </button>
            <button className="icon-btn" type="button" aria-label="Theme">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a9 9 0 109 9 7 7 0 01-9-9z" />
              </svg>
            </button>
          </div>
        </header>

        <div className="content-area">{children}</div>
      </main>
    </div>
  )
}

export default MainLayout
