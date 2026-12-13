import { useCallback, useEffect, useMemo, useState } from 'react'
import AuthContext from '@/context/auth/AuthContext.js'
import { mockUser } from '@/mocks/account.js'

const STORAGE_KEY = 'relatos-de-papel-user'

function getInitialUser(initialUser) {
  if (initialUser !== undefined) return initialUser

  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

function AuthProvider({ children, initialUser }) {
  const [user, setUser] = useState(() => getInitialUser(initialUser))

  useEffect(() => {
    if (user) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  const login = useCallback((email) => {
    setUser({ ...mockUser, email })
  }, [])

  const logout = useCallback(() => setUser(null), [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [login, logout, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
