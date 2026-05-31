import { useCallback, useEffect, useMemo, useState } from 'react'
import * as authApi from '../api/auth'
import { getToken } from '../api/client'
import { AuthContext } from './authContext'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUser = useCallback(async () => {
    if (!getToken()) {
      setUser(null)
      setLoading(false)
      return
    }

    try {
      const data = await authApi.getMe()
      setUser(data.user)
    } catch {
      authApi.logout()
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadUser() // eslint-disable-line react-hooks/set-state-in-effect -- bootstrap session on mount
  }, [loadUser])

  const login = async (credentials) => {
    const data = await authApi.login(credentials)
    setUser(data.user)
    return data
  }

  const register = async (payload) => {
    const data = await authApi.register(payload)
    setUser(data.user)
    return data
  }

  const logout = () => {
    authApi.logout()
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, loading, login, register, logout, isAuthenticated: !!user }),
    [user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
