import { useEffect, useState } from 'react'
import '../styles/UserManagement.css'
import { API_ORIGIN, type RegisteredUser, userRegistrationAPI } from '../services/api'

interface User {
  id: number
  name: string
  employeeId: string
  enrolledDate: string
  photo: string
}

interface EnrollFormData {
  employeeId: string
  fullName: string
  photo: File | null
  photoPreview: string | null
}

function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const [showEnrollModal, setShowEnrollModal] = useState(false)
  const [formData, setFormData] = useState<EnrollFormData>({
    employeeId: '',
    fullName: '',
    photo: null,
    photoPreview: null,
  })

  const mapApiUser = (apiUser: RegisteredUser): User => ({
    id: apiUser.id,
    name: apiUser.full_name,
    employeeId: apiUser.employee_id,
    enrolledDate: new Date(apiUser.created_at).toLocaleDateString('en-GB'),
    photo: `${API_ORIGIN}${apiUser.face_image_url}`,
  })

  const loadUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const apiUsers = await userRegistrationAPI.list()
      setUsers(apiUsers.map(mapApiUser))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({
        ...prev,
        photo: file,
      }))
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          photoPreview: reader.result as string,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCaptureFromCamera = () => {
    setError('Live camera capture is not enabled yet. Please upload a photo.')
  }

  const handleRetake = () => {
    setFormData((prev) => ({
      ...prev,
      photoPreview: null,
    }))
  }

  const handleEnrollUser = async () => {
    if (!formData.employeeId || !formData.fullName || !formData.photoPreview) {
      return
    }

    setSubmitting(true)
    setError(null)
    try {
      const user = await userRegistrationAPI.register({
        employee_id: formData.employeeId,
        full_name: formData.fullName,
        image_base64: formData.photoPreview,
      })
      setUsers((prev) => [mapApiUser(user), ...prev])
      setShowEnrollModal(false)
      setFormData({
        employeeId: '',
        fullName: '',
        photo: null,
        photoPreview: null,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to enroll user')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteUser = async (id: number) => {
    setError(null)
    try {
      await userRegistrationAPI.delete(id)
      setUsers((prev) => prev.filter((user) => user.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete user')
    }
  }

  const closeModal = () => {
    setShowEnrollModal(false)
    setFormData({
      employeeId: '',
      fullName: '',
      photo: null,
      photoPreview: null,
    })
  }

  return (
    <div className="user-management-page">
      <div className="user-header">
        <div className="user-header-content">
          <h1>User Management</h1>
          <p className="user-subtitle">Manage enrolled users and face recognition data</p>
        </div>
        <button className="btn-enroll-user" type="button" onClick={() => setShowEnrollModal(true)}>
          <span className="icon">+</span>
          Enroll User
        </button>
      </div>

      {error ? <p className="user-subtitle">Error: {error}</p> : null}

      {loading && !showEnrollModal ? (
        <div className="empty-state">
          <h2>Loading users...</h2>
        </div>
      ) : users.length === 0 && !showEnrollModal ? (
        <div className="empty-state">
          <h2>No users enrolled</h2>
          <p>Click "Enroll User" to add your first user</p>
        </div>
      ) : (
        <div className="users-grid">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-photo">
                {user.photo ? (
                  <img src={user.photo} alt={user.name} />
                ) : (
                  <div className="photo-placeholder">No photo</div>
                )}
              </div>
              <div className="user-info">
                <h3 className="user-name">{user.name}</h3>
                <p className="user-employee-id">{user.employeeId}</p>
                <p className="user-enrolled-date">
                  <span className="calendar-icon">📅</span>
                  {user.enrolledDate}
                </p>
              </div>
              <div className="user-actions">
                <button className="action-btn view-btn" type="button" title="View">
                  👁️
                </button>
                <button
                  className="action-btn delete-btn"
                  type="button"
                  title="Delete"
                  onClick={() => handleDeleteUser(user.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showEnrollModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Enroll New User</h2>
              <button className="modal-close" type="button" onClick={closeModal}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="photo-section">
                <button
                  className="btn-upload-photo"
                  type="button"
                  onClick={() => document.getElementById('photoInput')?.click()}
                >
                  <span>📤</span>
                  Upload Photo
                </button>
                <input
                  id="photoInput"
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handlePhotoUpload}
                />
                <button className="btn-capture-camera" type="button" onClick={handleCaptureFromCamera}>
                  <span>📷</span>
                  Camera capture (soon)
                </button>

                {formData.photoPreview && (
                  <div className="captured-photo">
                    <img src={formData.photoPreview} alt="Captured" />
                    <button className="btn-retake" type="button" onClick={handleRetake}>
                      Retake
                    </button>
                  </div>
                )}
              </div>

              <div className="form-section">
                <div className="form-group">
                  <label htmlFor="employeeId">
                    Employee/Person ID <span className="required">*</span>
                  </label>
                  <input
                    id="employeeId"
                    type="text"
                    name="employeeId"
                    placeholder=""
                    value={formData.employeeId}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="fullName">
                    Full Name <span className="required">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    placeholder="e.g., John Doe"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                {formData.photoPreview && (
                  <div className="form-group">
                    <label>Face Photo</label>
                    <p className="form-help">Upload a clear photo showing the face</p>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" type="button" onClick={closeModal}>
                Cancel
              </button>
              <button
                className="btn-enroll-submit"
                type="button"
                onClick={handleEnrollUser}
                disabled={submitting || !formData.employeeId || !formData.fullName || !formData.photoPreview}
              >
                <span>✓</span>
                {submitting ? 'Saving...' : 'Enroll User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserManagementPage

