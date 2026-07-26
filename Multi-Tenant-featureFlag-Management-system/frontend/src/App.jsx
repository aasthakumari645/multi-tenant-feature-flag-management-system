import { useEffect, useState } from 'react'
import AuthScreen from './components/AuthScreen'
import Header from './components/Header'
import SuperAdminDashboard from './components/SuperAdminDashboard'
import OrgAdminDashboard from './components/OrgAdminDashboard'
import EndUserDashboard from './components/EndUserDashboard'
import { getProfile } from './services/api'

const SESSION_KEY = 'feature-flag-session'

function getStoredSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY))
  } catch {
    return null
  }
}

function App() {
  const [session, setSession] = useState(getStoredSession)
  const [loading, setLoading] = useState(() => Boolean(getStoredSession()))

  useEffect(() => {
    const storedSession = getStoredSession()
    if (!storedSession?.token) return

    getProfile(storedSession.token)
      .then((profile) => {
        const nextSession = { ...storedSession, user: profile }
        setSession(nextSession)
        localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
      })
      .catch(() => {
        localStorage.removeItem(SESSION_KEY)
        setSession(null)
      })
      .finally(() => setLoading(false))
  }, [])

  function handleAuthenticated(nextSession) {
    setSession(nextSession)
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
  }

  function handleSignOut() {
    localStorage.removeItem(SESSION_KEY)
    setSession(null)
  }

  if (loading) {
    return <div className="app-loading">Loading your workspace…</div>
  }

  if (!session) {
    return <AuthScreen onAuthenticated={handleAuthenticated} />
  }

  const dashboardProps = { token: session.token, user: session.user }

  return (
    <div className="app-shell">
      <Header user={session.user} onSignOut={handleSignOut} />
      <main className="page-content">
        {session.user.role === 'SUPER_ADMIN' && <SuperAdminDashboard {...dashboardProps} />}
        {session.user.role === 'ORG_ADMIN' && <OrgAdminDashboard {...dashboardProps} />}
        {session.user.role === 'END_USER' && <EndUserDashboard {...dashboardProps} />}
      </main>
    </div>
  )
}

export default App
