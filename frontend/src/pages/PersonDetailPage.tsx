import { useMemo, useState } from 'react'
import '../styles/PersonDetailPage.css'

interface UserRow {
  id: string
  initials: string
  name: string
  contact: string
  department: string
  position: string
  status: 'active' | 'inactive'
  images: number
}

const rows: UserRow[] = [
  { id: 'E02740', initials: 'SV', name: 'SOJAN V ANTONY', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 3 },
  { id: 'E01653', initials: 'ST', name: 'SHEKH TUNNU', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 0 },
  { id: 'E01619', initials: 'RL', name: 'RAMPURAM UMBAIAH', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 0 },
  { id: 'E01947', initials: 'GV', name: 'GANESH VERMA', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 0 },
  { id: 'E02507', initials: 'SK', name: 'SURESH KUMAR', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 0 },
  { id: 'E02143', initials: 'RL', name: 'RAM LALIT SINGH', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 0 },
  { id: 'E01836', initials: 'BB', name: 'BIND BIHARI GAUR', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 0 },
  { id: 'E01839', initials: 'BM', name: 'BHOLA MUNNAR', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 0 },
  { id: 'E01618', initials: 'AK', name: 'ARVIND KUMAR', contact: 'No phone', department: 'No department', position: 'No position', status: 'active', images: 0 },
]

function PersonDetailPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all')

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const searchHit =
        row.name.toLowerCase().includes(search.toLowerCase()) || row.id.toLowerCase().includes(search.toLowerCase())
      const statusHit = filter === 'all' ? true : row.status === filter
      return searchHit && statusHit
    })
  }, [search, filter])

  return (
    <section className="users-page">
      <div className="users-topbar">
        <div>
          <h1>Users</h1>
          <p>Manage system users and their permissions</p>
        </div>

        <div className="users-actions">
          <button type="button" className="btn btn-secondary">
            Refresh
          </button>
          <button type="button" className="btn btn-green">
            Import from API
          </button>
          <button type="button" className="btn btn-red">
            Add User
          </button>
        </div>
      </div>

      <div className="users-filters">
        <div className="search-wrap">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="users-search"
          />
        </div>
        <div className="chip-group">
          <button
            type="button"
            className={`chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`chip ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            type="button"
            className={`chip ${filter === 'inactive' ? 'active' : ''}`}
            onClick={() => setFilter('inactive')}
          >
            Inactive
          </button>
        </div>
      </div>

      <div className="users-table-wrap">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Contact</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row) => (
              <tr key={row.id}>
                <td>
                  <div className="user-cell">
                    <div className="avatar">{row.initials}</div>
                    <div className="user-meta">
                      <p className="name">{row.name}</p>
                      <p className="detail">ID: {row.id}</p>
                      {row.images > 0 && <p className="detail">{row.images} images</p>}
                    </div>
                  </div>
                </td>
                <td className="muted-cell">{row.contact}</td>
                <td>
                  <p className="muted-cell">{row.department}</p>
                  <p className="muted-sub">{row.position}</p>
                </td>
                <td>
                  <span className={`status ${row.status}`}>
                    {row.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    <button type="button" className="mini-btn">
                      View
                    </button>
                    <button type="button" className="mini-btn">
                      Edit
                    </button>
                    <button type="button" className="mini-btn danger">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="copyright">Copyright © ENVARD 2025 | TimeX</p>
    </section>
  )
}

export default PersonDetailPage
