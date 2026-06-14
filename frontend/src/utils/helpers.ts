// Utility functions for the application

// Format date to readable format
export const formatDate = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

// Format time
export const formatTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

// Format datetime
export const formatDateTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return `${formatDate(d)} ${formatTime(d)}`
}

// Convert bytes to readable file size
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

// Validate email
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate phone number
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
}

// Get time ago string (e.g., "2 minutes ago")
export const getTimeAgo = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const seconds = Math.floor((now.getTime() - d.getTime()) / 1000)

  let interval = Math.floor(seconds / 31536000)
  if (interval >= 1) return interval + ' year' + (interval > 1 ? 's' : '') + ' ago'

  interval = Math.floor(seconds / 2592000)
  if (interval >= 1) return interval + ' month' + (interval > 1 ? 's' : '') + ' ago'

  interval = Math.floor(seconds / 86400)
  if (interval >= 1) return interval + ' day' + (interval > 1 ? 's' : '') + ' ago'

  interval = Math.floor(seconds / 3600)
  if (interval >= 1) return interval + ' hour' + (interval > 1 ? 's' : '') + ' ago'

  interval = Math.floor(seconds / 60)
  if (interval >= 1) return interval + ' minute' + (interval > 1 ? 's' : '') + ' ago'

  return Math.floor(seconds) + ' second' + (seconds > 1 ? 's' : '') + ' ago'
}

// Sort array of objects by a property
export const sortBy = <T extends Record<string, any>>(
  array: T[],
  property: keyof T,
  direction: 'asc' | 'desc' = 'asc'
): T[] => {
  return [...array].sort((a, b) => {
    if (a[property] < b[property]) return direction === 'asc' ? -1 : 1
    if (a[property] > b[property]) return direction === 'asc' ? 1 : -1
    return 0
  })
}

// Filter array based on search query
export const filterBySearch = <T extends Record<string, any>>(
  array: T[],
  query: string,
  fields: (keyof T)[]
): T[] => {
  if (!query) return array
  const lowerQuery = query.toLowerCase()
  return array.filter((item) =>
    fields.some((field) => String(item[field]).toLowerCase().includes(lowerQuery))
  )
}

// Debounce function
export const debounce = <T extends (...args: any[]) => any>(func: T, wait: number) => {
  let timeout: ReturnType<typeof setTimeout> | null = null

  return ((...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }) as T
}

// Deep copy object
export const deepCopy = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj))
}

// Check if object is empty
export const isEmpty = (obj: Record<string, any>): boolean => {
  return Object.keys(obj).length === 0
}

// Get object values safely
export const safeGet = <T>(obj: Record<string, any>, path: string, defaultValue?: T): T => {
  const keys = path.split('.')
  let result: any = obj

  for (const key of keys) {
    if (result && typeof result === 'object') {
      result = result[key]
    } else {
      return defaultValue as T
    }
  }

  return result ?? defaultValue
}

export default {
  formatDate,
  formatTime,
  formatDateTime,
  formatFileSize,
  isValidEmail,
  isValidPhone,
  getTimeAgo,
  sortBy,
  filterBySearch,
  debounce,
  deepCopy,
  isEmpty,
  safeGet,
}
