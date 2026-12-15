

import { AuthContext } from './AuthContextObject'
import { useEffect, useState, type ReactNode } from 'react'
import type { User } from '../types/auth.types'
import { getProfile } from '../services/auth.services'


interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const logout = () => {
    localStorage.removeItem('access_token')
    setUser(null)
  }

  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('access_token')

      if (!token) {
        setLoading(false)
        return
      }

      try {
        const profile = await getProfile()
        setUser(profile)
      } catch {
        localStorage.removeItem('access_token')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    restoreSession()
  }, [])

  const isAuthenticated = Boolean(user)

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        logout,
        isAuthenticated,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

