const API_URL = import.meta.env.VITE_API_URL || '/api'

export const getToken = () => localStorage.getItem('token')

export const setToken = (token) => {
  if (token) localStorage.setItem('token', token)
  else localStorage.removeItem('token')
}

import { ApiError } from './errors.js'
export { ApiError }

export async function apiRequest(path, options = {}) {
  const token = getToken()
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...options.headers,
  }

  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${API_URL}${path}`, { ...options, headers })

  const data = await res.json().catch(() => null)

  if (!res.ok) {
    throw new ApiError(data?.message || 'Request failed', res.status)
  }

  return data
}
