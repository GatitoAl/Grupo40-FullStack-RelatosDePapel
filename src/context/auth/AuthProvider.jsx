import { useMemo, useState } from 'react'
import AuthContext from '@/context/auth/AuthContext.js'

function AuthProvider({ children, initialUser = null }) {
  const [user] = useState(initialUser)

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
