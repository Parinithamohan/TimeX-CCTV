import { useState } from 'react'
import PersonSearch from '../components/PersonSearch'
import '../styles/SearchPage.css'

interface Recognition {
  id: number
  personName: string
  cameraName: string
  timestamp: string
  confidence: number
  imageUrl: string
  location: string
}

function SearchPage() {
  const [recognitions] = useState<Recognition[]>([
    { id: 1, personName: 'John Doe', cameraName: 'Main Entrance', timestamp: '2024-02-20 09:15:32', confidence: 98.5, imageUrl: '👤', location: 'Building A' },
    { id: 2, personName: 'Jane Smith', cameraName: 'Lobby', timestamp: '2024-02-20 09:12:15', confidence: 97.2, imageUrl: '👤', location: 'Building B' },
    { id: 3, personName: 'Bob Wilson', cameraName: 'Parking Lot', timestamp: '2024-02-20 08:45:22', confidence: 96.8, imageUrl: '👤', location: 'Outdoor' },
    { id: 4, personName: 'Alice Brown', cameraName: 'Server Room', timestamp: '2024-02-20 08:30:10', confidence: 95.3, imageUrl: '👤', location: 'Floor 1' },
    { id: 5, personName: 'John Doe', cameraName: 'Main Entrance', timestamp: '2024-02-19 17:45:50', confidence: 99.1, imageUrl: '👤', location: 'Building A' },
  ])

  const [searchFilters, setSearchFilters] = useState({
    personName: '',
    cameraName: '',
    dateFrom: '',
    dateTo: '',
    minConfidence: 90,
  })

  const [reportType, setReportType] = useState<'hourly' | 'daily' | 'weekly' | 'monthly'>('daily')
  const [selectedPerson, setSelectedPerson] = useState<any>(null)

  const filteredRecognitions = recognitions.filter((r) => {
    const personMatch = selectedPerson
      ? r.personName === selectedPerson.name
      : r.personName.toLowerCase().includes(searchFilters.personName.toLowerCase())
    const cameraMatch = r.cameraName.toLowerCase().includes(searchFilters.cameraName.toLowerCase())
    const confidenceMatch = r.confidence >= searchFilters.minConfidence
    return personMatch && cameraMatch && confidenceMatch
  })

  const handleExportReport = () => {
    const reportData = {
      type: reportType,
      generatedAt: new Date().toISOString(),
      filters: searchFilters,
      results: filteredRecognitions,
      totalCount: filteredRecognitions.length,
    }
    const dataStr = JSON.stringify(reportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `recognition_report_${new Date().toISOString().split('T')[0]}.json`
    link.click()
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 98) return '#4caf50'
    if (confidence >= 95) return '#8bc34a'
    if (confidence >= 90) return '#ffc107'
    return '#f44336'
  }

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>Search & Reports</h1>
      </div>

      <div className="person-search-section">
        <PersonSearch
          onSelect={(person) => {
            setSelectedPerson(person)
            setSearchFilters({ ...searchFilters, personName: person.name })
          }}
        />
        {selectedPerson && (
          <div className="selected-person-info">
            <span>{selectedPerson.name}</span>
            <button onClick={() => {
              setSelectedPerson(null)
              setSearchFilters({ ...searchFilters, personName: '' })
            }}>
              Clear Selection
            </button>
          </div>
        )}
      </div>

      <div className="report-controls">
        <div className="report-type-selector">
          <label>Report Type:</label>
          <div className="type-buttons">
            {(['hourly', 'daily', 'weekly', 'monthly'] as const).map((type) => (
              <button
                key={type}
                className={`type-btn ${reportType === type ? 'active' : ''}`}
                onClick={() => setReportType(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <button className="export-btn" onClick={handleExportReport}>
          📊 Export Report
        </button>
      </div>

      <div className="search-filters">
        <h2>Filters</h2>

        <div className="filter-row">
          <div className="filter-group">
            <label>Camera Name</label>
            <input
              type="text"
              placeholder="Search by camera"
              value={searchFilters.cameraName}
              onChange={(e) => setSearchFilters({ ...searchFilters, cameraName: e.target.value })}
            />
          </div>

          <div className="filter-group">
            <label>Date From</label>
            <input
              type="date"
              value={searchFilters.dateFrom}
              onChange={(e) => setSearchFilters({ ...searchFilters, dateFrom: e.target.value })}
            />
          </div>

          <div className="filter-group">
            <label>Date To</label>
            <input
              type="date"
              value={searchFilters.dateTo}
              onChange={(e) => setSearchFilters({ ...searchFilters, dateTo: e.target.value })}
            />
          </div>

          <div className="filter-group">
            <label>Min Confidence: {searchFilters.minConfidence}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={searchFilters.minConfidence}
              onChange={(e) => setSearchFilters({ ...searchFilters, minConfidence: parseInt(e.target.value) })}
            />
          </div>
        </div>
      </div>

      <div className="results-section">
        <div className="results-header">
          <h2>Recognition Results ({filteredRecognitions.length})</h2>
          <span className="result-count">Total: {filteredRecognitions.length} detections</span>
        </div>

        {filteredRecognitions.length === 0 ? (
          <div className="no-results">
            <p>No recognition records found matching your criteria.</p>
          </div>
        ) : (
          <div className="results-table-container">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Person Name</th>
                  <th>Camera</th>
                  <th>Location</th>
                  <th>Timestamp</th>
                  <th>Confidence</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecognitions.map((recognition) => (
                  <tr key={recognition.id}>
                    <td>
                      <strong>{recognition.personName}</strong>
                    </td>
                    <td>{recognition.cameraName}</td>
                    <td>{recognition.location}</td>
                    <td>{recognition.timestamp}</td>
                    <td>
                      <div className="confidence-display">
                        <div
                          className="confidence-bar"
                          style={{
                            width: `${recognition.confidence}%`,
                            backgroundColor: getConfidenceColor(recognition.confidence),
                          }}
                        ></div>
                        <span>{recognition.confidence.toFixed(1)}%</span>
                      </div>
                    </td>
                    <td>
                      <div className="image-preview">{recognition.imageUrl}</div>
                    </td>
                    <td className="actions-column">
                      <button className="btn-view">View</button>
                      <button className="btn-details">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="statistics-section">
        <h2>Statistics</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <label>Total Detections</label>
            <div className="stat-value">{filteredRecognitions.length}</div>
          </div>
          <div className="stat-item">
            <label>Avg. Confidence</label>
            <div className="stat-value">
              {filteredRecognitions.length > 0 ? (filteredRecognitions.reduce((sum, r) => sum + r.confidence, 0) / filteredRecognitions.length).toFixed(1) + '%' : 'N/A'}
            </div>
          </div>
          <div className="stat-item">
            <label>High Confidence (&gt;98%)</label>
            <div className="stat-value">{filteredRecognitions.filter((r) => r.confidence > 98).length}</div>
          </div>
          <div className="stat-item">
            <label>Unique Persons</label>
            <div className="stat-value">{new Set(filteredRecognitions.map((r) => r.personName)).size}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchPage
