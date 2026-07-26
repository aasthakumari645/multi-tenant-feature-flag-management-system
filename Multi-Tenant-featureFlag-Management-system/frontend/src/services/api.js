const API_BASE = import.meta.env.VITE_API_URL || '/api'

async function request(path, { token, method = 'GET', body } = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok || !payload.success) throw new Error(payload.message || 'Unable to complete the request')
  return payload.data
}

export const login = (credentials) => request('/auth/login', { method: 'POST', body: credentials })
export const signup = (details) => request('/auth/signup', { method: 'POST', body: details })
export const getProfile = (token) => request('/users/me', { token })
export const getOrganizations = (token) => request('/organizations', { token })
export const createOrganization = (token, details) => request('/organizations', { token, method: 'POST', body: details })
export const getFeatures = (token) => request('/features', { token })
export const createFeature = (token, details) => request('/features', { token, method: 'POST', body: details })
export const updateFeature = (token, id, details) => request(`/features/${id}`, { token, method: 'PUT', body: details })
export const deleteFeature = (token, id) => request(`/features/${id}`, { token, method: 'DELETE' })
export const checkFeature = (token, featureKey) => request('/features/check', { token, method: 'POST', body: { featureKey } })
