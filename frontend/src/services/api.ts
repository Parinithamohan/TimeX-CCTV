// API Service
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8003/api'
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '')

// Utility function for API requests
async function apiRequest(
  endpoint: string,
  options: { method?: string; body?: any; headers?: any } = {}
) {
  const { method = 'GET', body, headers = {} } = options

  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  }

  if (body) {
    config.body = JSON.stringify(body)
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('API Request Error:', error)
    throw error
  }
}

// Person APIs
export const personAPI = {
  getAll: () => apiRequest('/persons'),
  getById: (id: number) => apiRequest(`/persons/${id}`),
  create: (data: any) => apiRequest('/persons', { method: 'POST', body: data }),
  update: (id: number, data: any) => apiRequest(`/persons/${id}`, { method: 'PUT', body: data }),
  delete: (id: number) => apiRequest(`/persons/${id}`, { method: 'DELETE' }),
  search: (query: string) => apiRequest(`/persons/search?q=${encodeURIComponent(query)}`),
}

// Camera APIs
export const cameraAPI = {
  getAll: () => apiRequest('/cameras'),
  getById: (id: number) => apiRequest(`/cameras/${id}`),
  create: (data: any) => apiRequest('/cameras', { method: 'POST', body: data }),
  update: (id: number, data: any) => apiRequest(`/cameras/${id}`, { method: 'PUT', body: data }),
  delete: (id: number) => apiRequest(`/cameras/${id}`, { method: 'DELETE' }),
  getLocations: () => apiRequest('/cameras/locations'),
}

// Recognition APIs
export const recognitionAPI = {
  getAll: (filters?: any) => {
    let endpoint = '/recognitions'
    if (filters) {
      const params = new URLSearchParams(filters).toString()
      endpoint += `?${params}`
    }
    return apiRequest(endpoint)
  },
  getById: (id: number) => apiRequest(`/recognitions/${id}`),
  search: (personId?: number, cameraId?: number, dateRange?: any) =>
    apiRequest('/recognitions/search', {
      method: 'POST',
      body: { personId, cameraId, dateRange },
    }),
  getReport: (reportType: 'hourly' | 'daily' | 'weekly' | 'monthly', filters?: any) =>
    apiRequest(`/recognitions/report/${reportType}`, {
      method: 'POST',
      body: filters,
    }),
}

// Dashboard APIs
export const dashboardAPI = {
  getStats: () => apiRequest('/dashboard/stats'),
  getRecentActivity: () => apiRequest('/dashboard/activity'),
  getAnalytics: (timeRange?: string) =>
    apiRequest(`/dashboard/analytics${timeRange ? `?range=${timeRange}` : ''}`),
}

// Auth/Settings APIs (if needed)
export const authAPI = {
  login: (username: string, password: string) =>
    apiRequest('/auth/login', { method: 'POST', body: { username, password } }),
  logout: () => apiRequest('/auth/logout', { method: 'POST' }),
  getCurrentUser: () => apiRequest('/auth/me'),
}

export const settingsAPI = {
  getSettings: () => apiRequest('/settings'),
  updateSettings: (data: any) => apiRequest('/settings', { method: 'PUT', body: data }),
}

export interface RegisteredUser {
  id: number
  employee_id: string
  full_name: string
  created_at: string
  face_image_url: string
}

export const userRegistrationAPI = {
  list: async (): Promise<RegisteredUser[]> => {
    const data = await apiRequest('/users')
    return Array.isArray(data?.users) ? data.users : []
  },
  register: async (payload: {
    employee_id: string
    full_name: string
    image_base64: string
  }): Promise<RegisteredUser> => {
    const data = await apiRequest('/users/register', { method: 'POST', body: payload })
    return data.user
  },
  delete: (id: number) => apiRequest(`/users/${id}`, { method: 'DELETE' }),
}

// Timeline/Events APIs
export const eventsAPI = {
  getAll: (limit?: number) =>
    apiRequest(`/events${limit ? `?limit=${limit}` : ''}`),
  getByType: (type: string) => apiRequest(`/events/type/${type}`),
}

export default {
  personAPI,
  cameraAPI,
  recognitionAPI,
  dashboardAPI,
  authAPI,
  settingsAPI,
  eventsAPI,
  userRegistrationAPI,
}
