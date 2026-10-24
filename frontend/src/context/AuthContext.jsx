import { createContext, useEffect, useState } from 'react'
import authService from '../services/auth.service'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('sy_digital_user')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const [loading, setLoading] = useState(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('sy_digital_token') : null
    return Boolean(token)
  })

  useEffect(() => {
    const token = localStorage.getItem('sy_digital_token')
    if (!token) return

    authService.fetchProfile()
      .then((userData) => {
        if (userData) {
          localStorage.setItem('sy_digital_user', JSON.stringify(userData))
          setUser(userData)
        }
      })
      .catch(() => {
        localStorage.removeItem('sy_digital_token')
        localStorage.removeItem('sy_digital_user')
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    try {
      setLoading(true)
      const payload = await authService.login(email, password)
      if (payload?.user) {
        localStorage.setItem('sy_digital_user', JSON.stringify(payload.user))
        setUser(payload.user)
      }
      return payload
    } finally {
      setLoading(false)
    }
  }

  const register = async (payload) => {
    return await authService.register(payload)
  }

  const logout = () => {
    localStorage.removeItem('sy_digital_token')
    localStorage.removeItem('sy_digital_user')
    setUser(null)
    return authService.logout()
  }

  return (
    <AuthContext.Provider value={{ user, setUser, login, loading, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
