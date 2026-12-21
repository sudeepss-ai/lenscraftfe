export const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

const ADMIN_AUTH_KEY = 'lenscraft_admin_auth'
const PHOTOGRAPHER_AUTH_KEY = 'lenscraft_photographer_auth'

export const getAdminAuth = () => {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_AUTH_KEY) || 'null')
  } catch {
    return null
  }
}

export const setAdminAuth = (auth) => {
  localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(auth))
}

export const clearAdminAuth = () => {
  localStorage.removeItem(ADMIN_AUTH_KEY)
}

export const getPhotographerAuth = () => {
  try {
    return JSON.parse(localStorage.getItem(PHOTOGRAPHER_AUTH_KEY) || 'null')
  } catch {
    return null
  }
}

export const setPhotographerAuth = (auth) => {
  localStorage.setItem(PHOTOGRAPHER_AUTH_KEY, JSON.stringify(auth))
}

export const clearPhotographerAuth = () => {
  localStorage.removeItem(PHOTOGRAPHER_AUTH_KEY)
}

/**
 * Resolve backend-relative upload paths to full URLs while keeping bundled asset paths intact.
 */
export const resolveImageUrl = (url) => {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url
  }
  if (url.startsWith('/uploads')) {
    return `${API_BASE}${url}`
  }
  return url
}

/**
 * Perform a JSON or FormData request against the Lenscraft backend API.
 */
export const apiRequest = async (path, options = {}) => {
  const { authRole, ...fetchOptions } = options
  const isFormData = fetchOptions.body instanceof FormData
  const headers = isFormData
    ? { ...(fetchOptions.headers || {}) }
    : { 'Content-Type': 'application/json', ...(fetchOptions.headers || {}) }

  if (authRole === 'admin') {
    const adminAuth = getAdminAuth()
    if (adminAuth?.token) {
      headers.Authorization = `Bearer ${adminAuth.token}`
    }
  } else if (authRole === 'photographer') {
    const photographerAuth = getPhotographerAuth()
    const adminAuth = getAdminAuth()
    const token = photographerAuth?.token || adminAuth?.token
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...fetchOptions,
    headers,
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith('/api/auth/account')) {
      if (authRole === 'admin') clearAdminAuth()
      if (authRole === 'photographer') clearPhotographerAuth()
    }
    throw new Error(data.error || `Request failed (${response.status})`)
  }
  return data
}
