import { useCallback, useEffect, useMemo, useState } from 'react'
import AuthContext from '@/context/auth/AuthContext.js'
import {
  authenticateAccount,
  registerAccount,
  requestDemoPasswordReset,
  resetDemoPassword,
} from '@/context/auth/authStore.js'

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

  const login = useCallback(async (email, password) => {
    const authenticatedUser = await authenticateAccount(email, password)
    if (!authenticatedUser) return { success: false }

    setUser(authenticatedUser)
    return { success: true }
  }, [])

  const register = useCallback(async (details) => {
    const result = await registerAccount(details)
    if (result.success) setUser(result.user)
    return result
  }, [])

  const requestPasswordReset = useCallback((email) => requestDemoPasswordReset(email), [])

  const resetPassword = useCallback(
    (token, password) => resetDemoPassword(token, password),
    [],
  )

  const logout = useCallback(() => setUser(null), [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      requestPasswordReset,
      resetPassword,
      logout,
    }),
    [login, logout, register, requestPasswordReset, resetPassword, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
