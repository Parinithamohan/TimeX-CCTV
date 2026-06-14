import { useState } from 'react'
import '../styles/SettingsPage.css'

interface SettingsData {
  camera: {
    autoStartStreams: boolean
    frameRate: number
    reconnectAttempts: number
    reconnectDelay: number
    streamQuality: number
  }
  faceRecognition: {
    confidenceThreshold: number
    detectionModel: string
    maxDistanceThreshold: number
    processEveryNthFrame: number
    recognitionCooldown: number
  }
  notifications: {
    emailEnabled: boolean
    emailOnSystemError: boolean
    emailOnUnknownFace: boolean
    webhookUrl: string
  }
  dataPrivacy: {
    allowFaceExport: boolean
    anonymizeAfterDays: number
    faceImageRetentionDays: number
    storeFaceImages: boolean
  }
  security: {
    apiRateLimit: number
    maxLoginAttempts: number
    requireHttps: boolean
    sessionTimeout: number
  }
  system: {
    autoCleanupLogs: boolean
    backupEnabled: boolean
    backupFrequency: string
    logLevel: string
    logRetentionDays: number
  }
}

const defaultSettings: SettingsData = {
  camera: {
    autoStartStreams: true,
    frameRate: 30,
    reconnectAttempts: 3,
    reconnectDelay: 5,
    streamQuality: 50,
  },
  faceRecognition: {
    confidenceThreshold: 0.85,
    detectionModel: 'HOG (Fast, CPU)',
    maxDistanceThreshold: 0.15,
    processEveryNthFrame: 1,
    recognitionCooldown: 60,
  },
  notifications: {
    emailEnabled: false,
    emailOnSystemError: true,
    emailOnUnknownFace: false,
    webhookUrl: '',
  },
  dataPrivacy: {
    allowFaceExport: false,
    anonymizeAfterDays: 0,
    faceImageRetentionDays: 90,
    storeFaceImages: true,
  },
  security: {
    apiRateLimit: 100,
    maxLoginAttempts: 5,
    requireHttps: false,
    sessionTimeout: 3600,
  },
  system: {
    autoCleanupLogs: true,
    backupEnabled: false,
    backupFrequency: 'Daily',
    logLevel: 'INFO',
    logRetentionDays: 30,
  },
}

type SettingSection = 'camera' | 'faceRecognition' | 'notifications' | 'dataPrivacy' | 'security' | 'system'

function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>(defaultSettings)
  const [activeSection, setActiveSection] = useState<SettingSection>('camera')

  const menuItems: Array<{ id: SettingSection; label: string; icon: string }> = [
    { id: 'camera', label: 'Camera Settings', icon: '📷' },
    { id: 'faceRecognition', label: 'Face Recognition', icon: 'ℹ️' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'dataPrivacy', label: 'Data Privacy', icon: '🔒' },
    { id: 'security', label: 'Security', icon: '🛡️' },
    { id: 'system', label: 'System', icon: '⚙️' },
  ]

  const handleToggle = (section: SettingSection, field: string) => {
    setSettings((prev) => {
      const sectionData = prev[section] as Record<string, unknown>
      return {
        ...prev,
        [section]: {
          ...sectionData,
          [field]: !Boolean(sectionData[field]),
        },
      } as SettingsData
    })
  }

  const handleInputChange = (section: SettingSection, field: string, value: string | number) => {
    setSettings((prev) => {
      const sectionData = prev[section] as Record<string, unknown>
      return {
        ...prev,
        [section]: {
          ...sectionData,
          [field]: value,
        },
      } as SettingsData
    })
  }

  const renderCameraSettings = () => (
    <div className="settings-section">
      <h2 className="section-title">📷 Camera Settings</h2>

      <div className="setting-item">
        <div className="setting-header">
          <label>Auto Start Streams</label>
          <p className="setting-description">Automatically start camera streams on system startup</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.camera.autoStartStreams}
          onChange={() => handleToggle('camera', 'autoStartStreams')}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="frameRate">Frame Rate</label>
        <p className="setting-description">Target frame rate for camera streams</p>
        <input
          id="frameRate"
          type="number"
          className="setting-input"
          value={settings.camera.frameRate}
          onChange={(e) => handleInputChange('camera', 'frameRate', parseInt(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="reconnectAttempts">Reconnect Attempts</label>
        <p className="setting-description">Number of reconnection attempts for failed streams</p>
        <input
          id="reconnectAttempts"
          type="number"
          className="setting-input"
          value={settings.camera.reconnectAttempts}
          onChange={(e) => handleInputChange('camera', 'reconnectAttempts', parseInt(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="reconnectDelay">Reconnect Delay</label>
        <p className="setting-description">Delay in seconds between reconnection attempts</p>
        <input
          id="reconnectDelay"
          type="number"
          className="setting-input"
          value={settings.camera.reconnectDelay}
          onChange={(e) => handleInputChange('camera', 'reconnectDelay', parseInt(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <label>Stream Quality</label>
        <p className="setting-description">Stream quality: low, medium, high</p>
        <input
          type="range"
          className="setting-slider"
          value={settings.camera.streamQuality}
          onChange={(e) => handleInputChange('camera', 'streamQuality', parseInt(e.target.value))}
          min="0"
          max="100"
        />
      </div>
    </div>
  )

  const renderFaceRecognition = () => (
    <div className="settings-section">
      <h2 className="section-title">ℹ️ Face Recognition</h2>

      <div className="setting-item">
        <label htmlFor="confidenceThreshold">Confidence Threshold</label>
        <p className="setting-description">Minimum confidence threshold for face recognition (0.0-1.0)</p>
        <input
          id="confidenceThreshold"
          type="number"
          step="0.01"
          className="setting-input"
          value={settings.faceRecognition.confidenceThreshold}
          onChange={(e) => handleInputChange('faceRecognition', 'confidenceThreshold', parseFloat(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="detectionModel">Detection Model</label>
        <p className="setting-description">Face detection model: hog (fast, CPU) or cnn (accurate, GPU)</p>
        <select
          id="detectionModel"
          className="setting-select"
          value={settings.faceRecognition.detectionModel}
          onChange={(e) => handleInputChange('faceRecognition', 'detectionModel', e.target.value)}
        >
          <option>HOG (Fast, CPU)</option>
          <option>CNN (Accurate, GPU)</option>
        </select>
      </div>

      <div className="setting-item">
        <label htmlFor="maxDistanceThreshold">Max Distance Threshold</label>
        <p className="setting-description">Maximum face distance for recognition (lower = stricter)</p>
        <input
          id="maxDistanceThreshold"
          type="number"
          step="0.01"
          className="setting-input"
          value={settings.faceRecognition.maxDistanceThreshold}
          onChange={(e) => handleInputChange('faceRecognition', 'maxDistanceThreshold', parseFloat(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="processEveryNthFrame">Process Every Nth Frame</label>
        <p className="setting-description">Process every Nth frame (1 = every frame, 2 = every other frame)</p>
        <input
          id="processEveryNthFrame"
          type="number"
          className="setting-input"
          value={settings.faceRecognition.processEveryNthFrame}
          onChange={(e) => handleInputChange('faceRecognition', 'processEveryNthFrame', parseInt(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="recognitionCooldown">Recognition Cooldown</label>
        <p className="setting-description">Seconds between duplicate attendance records for same user</p>
        <input
          id="recognitionCooldown"
          type="number"
          className="setting-input"
          value={settings.faceRecognition.recognitionCooldown}
          onChange={(e) => handleInputChange('faceRecognition', 'recognitionCooldown', parseInt(e.target.value))}
        />
      </div>
    </div>
  )

  const renderNotifications = () => (
    <div className="settings-section">
      <h2 className="section-title">🔔 Notifications</h2>

      <div className="setting-item">
        <div className="setting-header">
          <label>Email Enabled</label>
          <p className="setting-description">Enable email notifications</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.notifications.emailEnabled}
          onChange={() => handleToggle('notifications', 'emailEnabled')}
        />
      </div>

      <div className="setting-item">
        <div className="setting-header">
          <label>Email On System Error</label>
          <p className="setting-description">Send email on system errors</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.notifications.emailOnSystemError}
          onChange={() => handleToggle('notifications', 'emailOnSystemError')}
        />
      </div>

      <div className="setting-item">
        <div className="setting-header">
          <label>Email On Unknown Face</label>
          <p className="setting-description">Send email when unknown face is detected</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.notifications.emailOnUnknownFace}
          onChange={() => handleToggle('notifications', 'emailOnUnknownFace')}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="webhookUrl">Webhook URL</label>
        <p className="setting-description">Webhook URL for real-time notifications</p>
        <input
          id="webhookUrl"
          type="text"
          className="setting-input"
          placeholder="Webhook URL for real-time"
          value={settings.notifications.webhookUrl}
          onChange={(e) => handleInputChange('notifications', 'webhookUrl', e.target.value)}
        />
      </div>
    </div>
  )

  const renderDataPrivacy = () => (
    <div className="settings-section">
      <h2 className="section-title">🔒 Data Privacy</h2>

      <div className="setting-item">
        <div className="setting-header">
          <label>Allow Face Export</label>
          <p className="setting-description">Allow exporting face data</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.dataPrivacy.allowFaceExport}
          onChange={() => handleToggle('dataPrivacy', 'allowFaceExport')}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="anonymizeAfterDays">Anonymize After Days</label>
        <p className="setting-description">Days after which to anonymize data (0 = never)</p>
        <input
          id="anonymizeAfterDays"
          type="number"
          className="setting-input"
          value={settings.dataPrivacy.anonymizeAfterDays}
          onChange={(e) => handleInputChange('dataPrivacy', 'anonymizeAfterDays', parseInt(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="faceImageRetention">Face Image Retention Days</label>
        <p className="setting-description">Days to retain face images</p>
        <input
          id="faceImageRetention"
          type="number"
          className="setting-input"
          value={settings.dataPrivacy.faceImageRetentionDays}
          onChange={(e) => handleInputChange('dataPrivacy', 'faceImageRetentionDays', parseInt(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <div className="setting-header">
          <label>Store Face Images</label>
          <p className="setting-description">Store captured face images</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.dataPrivacy.storeFaceImages}
          onChange={() => handleToggle('dataPrivacy', 'storeFaceImages')}
        />
      </div>
    </div>
  )

  const renderSecurity = () => (
    <div className="settings-section">
      <h2 className="section-title">🛡️ Security</h2>

      <div className="setting-item">
        <label htmlFor="apiRateLimit">Api Rate Limit</label>
        <p className="setting-description">API requests per minute per IP</p>
        <input
          id="apiRateLimit"
          type="number"
          className="setting-input"
          value={settings.security.apiRateLimit}
          onChange={(e) => handleInputChange('security', 'apiRateLimit', parseInt(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="maxLoginAttempts">Max Login Attempts</label>
        <p className="setting-description">Maximum login attempts before lockout</p>
        <input
          id="maxLoginAttempts"
          type="number"
          className="setting-input"
          value={settings.security.maxLoginAttempts}
          onChange={(e) => handleInputChange('security', 'maxLoginAttempts', parseInt(e.target.value))}
        />
      </div>

      <div className="setting-item">
        <div className="setting-header">
          <label>Require Https</label>
          <p className="setting-description">Require HTTPS for all connections</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.security.requireHttps}
          onChange={() => handleToggle('security', 'requireHttps')}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="sessionTimeout">Session Timeout</label>
        <p className="setting-description">Session timeout in seconds</p>
        <input
          id="sessionTimeout"
          type="number"
          className="setting-input"
          value={settings.security.sessionTimeout}
          onChange={(e) => handleInputChange('security', 'sessionTimeout', parseInt(e.target.value))}
        />
      </div>
    </div>
  )

  const renderSystem = () => (
    <div className="settings-section">
      <h2 className="section-title">⚙️ System</h2>

      <div className="setting-item">
        <div className="setting-header">
          <label>Auto Cleanup Logs</label>
          <p className="setting-description">Automatically clean up old log entries</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.system.autoCleanupLogs}
          onChange={() => handleToggle('system', 'autoCleanupLogs')}
        />
      </div>

      <div className="setting-item">
        <div className="setting-header">
          <label>Backup Enabled</label>
          <p className="setting-description">Enable automatic database backups</p>
        </div>
        <input
          type="checkbox"
          className="toggle-switch"
          checked={settings.system.backupEnabled}
          onChange={() => handleToggle('system', 'backupEnabled')}
        />
      </div>

      <div className="setting-item">
        <label htmlFor="backupFrequency">Backup Frequency</label>
        <p className="setting-description">Backup frequency: daily, weekly, monthly</p>
        <select
          id="backupFrequency"
          className="setting-select"
          value={settings.system.backupFrequency}
          onChange={(e) => handleInputChange('system', 'backupFrequency', e.target.value)}
        >
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>

      <div className="setting-item">
        <label htmlFor="logLevel">Log Level</label>
        <p className="setting-description">Application log level: DEBUG, INFO, WARNING, ERROR</p>
        <select
          id="logLevel"
          className="setting-select"
          value={settings.system.logLevel}
          onChange={(e) => handleInputChange('system', 'logLevel', e.target.value)}
        >
          <option>DEBUG</option>
          <option>INFO</option>
          <option>WARNING</option>
          <option>ERROR</option>
        </select>
      </div>

      <div className="setting-item">
        <label htmlFor="logRetention">Log Retention Days</label>
        <p className="setting-description">Number of days to retain logs</p>
        <input
          id="logRetention"
          type="number"
          className="setting-input"
          value={settings.system.logRetentionDays}
          onChange={(e) => handleInputChange('system', 'logRetentionDays', parseInt(e.target.value))}
        />
      </div>
    </div>
  )

  const renderSection = () => {
    switch (activeSection) {
      case 'camera':
        return renderCameraSettings()
      case 'faceRecognition':
        return renderFaceRecognition()
      case 'notifications':
        return renderNotifications()
      case 'dataPrivacy':
        return renderDataPrivacy()
      case 'security':
        return renderSecurity()
      case 'system':
        return renderSystem()
      default:
        return null
    }
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p className="settings-subtitle">Configure your TimeX application preferences</p>
        <div className="settings-actions">
          <button className="btn btn-secondary" type="button">
            Export
          </button>
          <button className="btn btn-danger" type="button">
            Reset to Defaults
          </button>
          <button className="btn btn-secondary" type="button">
            Refresh
          </button>
          <button className="btn btn-primary" type="button">
            Save
          </button>
        </div>
      </div>

      <div className="settings-container">
        <aside className="settings-sidebar">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`settings-menu-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </button>
          ))}
        </aside>

        <div className="settings-content">{renderSection()}</div>
      </div>
    </div>
  )
}

export default SettingsPage
