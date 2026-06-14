import { useState } from 'react'
import '../styles/PersonDetails.css'

interface Person {
  id: number
  name: string
  email: string
  phone: string
  department: string
  dateAdded: string
  status: 'active' | 'inactive'
  recognitions: number
}

type PersonFormData = {
  name: string
  email: string
  phone: string
  department: string
  status: Person['status']
}

function PersonDetails() {
  const [persons, setPersons] = useState<Person[]>([
    { id: 1, name: 'John Doe', email: 'john.doe@company.com', phone: '555-0101', department: 'Engineering', dateAdded: '2024-01-15', status: 'active', recognitions: 342 },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@company.com', phone: '555-0102', department: 'Marketing', dateAdded: '2024-01-20', status: 'active', recognitions: 218 },
    { id: 3, name: 'Bob Wilson', email: 'bob.wilson@company.com', phone: '555-0103', department: 'HR', dateAdded: '2024-02-01', status: 'active', recognitions: 156 },
    { id: 4, name: 'Alice Brown', email: 'alice.brown@company.com', phone: '555-0104', department: 'Finance', dateAdded: '2024-02-05', status: 'inactive', recognitions: 89 },
  ])

  const [isAddingPerson, setIsAddingPerson] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState<PersonFormData>({
    name: '',
    email: '',
    phone: '',
    department: 'Engineering',
    status: 'active'
  })

  const handleAddPerson = () => {
    if (formData.name.trim() && formData.email.trim()) {
      if (editingId) {
        setPersons(persons.map(p => p.id === editingId ? { ...p, ...formData } : p))
        setEditingId(null)
      } else {
        const newPerson: Person = {
          id: Math.max(...persons.map(p => p.id), 0) + 1,
          ...formData,
          dateAdded: new Date().toISOString().split('T')[0],
          recognitions: 0
        }
        setPersons([...persons, newPerson])
      }
      setFormData({ name: '', email: '', phone: '', department: 'Engineering', status: 'active' })
      setIsAddingPerson(false)
    }
  }

  const handleEditPerson = (person: Person) => {
    setFormData({
      name: person.name,
      email: person.email,
      phone: person.phone,
      department: person.department,
      status: person.status
    })
    setEditingId(person.id)
    setIsAddingPerson(true)
  }

  const handleDeletePerson = (id: number) => {
    setPersons(persons.filter(p => p.id !== id))
  }

  return (
    <div className="person-details">
      <div className="person-header">
        <h1>Person Management</h1>
        <button className="add-person-btn" onClick={() => {
          setIsAddingPerson(!isAddingPerson)
          setEditingId(null)
          setFormData({ name: '', email: '', phone: '', department: 'Engineering', status: 'active' })
        }}>
          {isAddingPerson ? '✕ Cancel' : '+ Add Person'}
        </button>
      </div>

      {isAddingPerson && (
        <div className="add-person-form">
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Sales">Sales</option>
                <option value="Operations">Operations</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <button className="submit-btn" onClick={handleAddPerson}>
            {editingId ? 'Update Person' : 'Add Person'}
          </button>
        </div>
      )}

      <div className="persons-table-container">
        {persons.length === 0 ? (
          <div className="no-persons">
            <p>No persons added yet. Click "Add Person" to get started!</p>
          </div>
        ) : (
          <table className="persons-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Date Added</th>
                <th>Status</th>
                <th>Recognitions</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {persons.map((person) => (
                <tr key={person.id} className={person.status === 'inactive' ? 'inactive' : ''}>
                  <td><strong>{person.name}</strong></td>
                  <td>{person.email}</td>
                  <td>{person.phone}</td>
                  <td>{person.department}</td>
                  <td>{person.dateAdded}</td>
                  <td>
                    <span className={`status-badge ${person.status}`}>
                      {person.status.charAt(0).toUpperCase() + person.status.slice(1)}
                    </span>
                  </td>
                  <td>{person.recognitions}</td>
                  <td className="actions-column">
                    <button className="btn-edit" onClick={() => handleEditPerson(person)}>Edit</button>
                    <button className="btn-delete" onClick={() => handleDeletePerson(person.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default PersonDetails
