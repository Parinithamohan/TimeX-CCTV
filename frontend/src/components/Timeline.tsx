import '../styles/Timeline.css'

interface TimelineEvent {
  id: number
  timestamp: string
  title: string
  description: string
  type: 'recognition' | 'alert' | 'camera' | 'system'
  personName?: string
  cameraName?: string
  confidence?: number
}

interface TimelineProps {
  events?: TimelineEvent[]
  compact?: boolean
}

function Timeline({ events, compact = false }: TimelineProps) {
  const defaultEvents: TimelineEvent[] = [
    {
      id: 1,
      timestamp: '2024-02-20 14:35:22',
      title: 'Person Recognized',
      description: 'John Doe identified at Main Entrance',
      type: 'recognition',
      personName: 'John Doe',
      cameraName: 'Main Entrance',
      confidence: 98.5,
    },
    {
      id: 2,
      timestamp: '2024-02-20 14:12:15',
      title: 'Unknown Person Alert',
      description: 'Unknown person detected at Parking Lot',
      type: 'alert',
      cameraName: 'Parking Lot',
      confidence: 68.2,
    },
    {
      id: 3,
      timestamp: '2024-02-20 13:45:10',
      title: 'Person Recognized',
      description: 'Jane Smith identified at Lobby',
      type: 'recognition',
      personName: 'Jane Smith',
      cameraName: 'Lobby',
      confidence: 97.2,
    },
    {
      id: 4,
      timestamp: '2024-02-20 13:20:40',
      title: 'Camera Online',
      description: 'Camera 5 (Conference Room) is now online',
      type: 'camera',
      cameraName: 'Conference Room',
    },
    {
      id: 5,
      timestamp: '2024-02-20 12:55:30',
      title: 'System Update',
      description: 'Face recognition model updated',
      type: 'system',
    },
  ]

  const timelineEvents = events || defaultEvents
  const displayEvents = compact ? timelineEvents.slice(0, 5) : timelineEvents

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'recognition':
        return '✓'
      case 'alert':
        return '⚠️'
      case 'camera':
        return '📹'
      case 'system':
        return '⚙️'
      default:
        return '●'
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case 'recognition':
        return '#4caf50'
      case 'alert':
        return '#ff9800'
      case 'camera':
        return '#2196f3'
      case 'system':
        return '#9c27b0'
      default:
        return '#999'
    }
  }

  return (
    <div className={`timeline ${compact ? 'compact' : ''}`}>
      <div className="timeline-container">
        {displayEvents.map((event, index) => (
          <div key={event.id} className="timeline-item">
            <div className="timeline-marker" style={{ backgroundColor: getEventColor(event.type) }}>
              <span className="timeline-icon">{getEventIcon(event.type)}</span>
            </div>

            <div className="timeline-content">
              <div className="timeline-header">
                <h4 className="timeline-title">{event.title}</h4>
                <span className="timeline-time">{event.timestamp}</span>
              </div>

              <p className="timeline-description">{event.description}</p>

              {(event.personName || event.cameraName || event.confidence) && (
                <div className="timeline-meta">
                  {event.personName && <span className="meta-tag">👤 {event.personName}</span>}
                  {event.cameraName && <span className="meta-tag">📹 {event.cameraName}</span>}
                  {event.confidence && <span className="meta-tag confidence">Confidence: {event.confidence.toFixed(1)}%</span>}
                </div>
              )}
            </div>

            {index < displayEvents.length - 1 && <div className="timeline-line"></div>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Timeline
