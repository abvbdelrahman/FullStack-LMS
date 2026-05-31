import { apiRequest, setToken } from './client'

export const register = async (payload) => {
  const data = await apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  setToken(data.token)
  return data
}

export const login = async (payload) => {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  setToken(data.token)
  return data
}

export const logout = () => {
  setToken(null)
}

export const getMe = () => apiRequest('/auth/me')
