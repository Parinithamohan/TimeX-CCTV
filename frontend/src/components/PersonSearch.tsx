import { useState } from 'react'
import '../styles/PersonSearch.css'

interface SearchResult {
  id: number
  name: string
  email: string
  department: string
  lastSeen: string
  recognitionCount: number
  matchScore: number
}

interface PersonSearchProps {
  onSelect?: (person: SearchResult) => void
}

function PersonSearch({ onSelect }: PersonSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [results] = useState<SearchResult[]>([
    { id: 1, name: 'John Doe', email: 'john.doe@company.com', department: 'Engineering', lastSeen: '10 min ago', recognitionCount: 342, matchScore: 98.5 },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@company.com', department: 'Marketing', lastSeen: '25 min ago', recognitionCount: 218, matchScore: 97.2 },
    { id: 3, name: 'Bob Wilson', email: 'bob.wilson@company.com', department: 'HR', lastSeen: '1 hour ago', recognitionCount: 156, matchScore: 96.8 },
  ])

  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim().length > 0) {
      setIsSearching(true)
      const filtered = results.filter(
        person =>
          person.name.toLowerCase().includes(query.toLowerCase()) ||
          person.email.toLowerCase().includes(query.toLowerCase()) ||
          person.department.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredResults(filtered)
    } else {
      setIsSearching(false)
      setFilteredResults([])
    }
  }

  const handleSelectPerson = (person: SearchResult) => {
    if (onSelect) {
      onSelect(person)
    }
    setSearchQuery('')
    setFilteredResults([])
    setIsSearching(false)
  }

  return (
    <div className="person-search">
      <div className="search-input-container">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search persons by name, email, or department..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          autoComplete="off"
        />
        {searchQuery && (
          <button
            className="clear-btn"
            onClick={() => {
              setSearchQuery('')
              setFilteredResults([])
              setIsSearching(false)
            }}
          >
            ✕
          </button>
        )}
      </div>

      {isSearching && (
        <div className="search-results">
          {filteredResults.length > 0 ? (
            <ul className="results-list">
              {filteredResults.map((person) => (
                <li
                  key={person.id}
                  className="result-item"
                  onClick={() => handleSelectPerson(person)}
                >
                  <div className="result-avatar">👤</div>
                  <div className="result-info">
                    <div className="result-name">{person.name}</div>
                    <div className="result-meta">
                      {person.email} • {person.department}
                    </div>
                    <div className="result-stats">
                      Last seen: {person.lastSeen} | Recognitions: {person.recognitionCount}
                    </div>
                  </div>
                  <div className="result-match">{person.matchScore.toFixed(1)}%</div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="no-results">No persons found matching "{searchQuery}"</div>
          )}
        </div>
      )}
    </div>
  )
}

export default PersonSearch
