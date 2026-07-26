import { useState } from 'react'
import { login, signup } from '../services/api'

function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'ORG_ADMIN', organizationId: '' })
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const isSignup = mode === 'signup'

  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }) }
  async function submit(event) {
    event.preventDefault(); setMessage(''); setBusy(true)
    try {
      const session = isSignup ? await signup(form) : await login({ email: form.email, password: form.password })
      onAuthenticated(session)
    } catch (error) { setMessage(error.message) } finally { setBusy(false) }
  }

  return <main className="auth-page"><section className="auth-panel"><div className="brand auth-brand"><span className="brand-mark">●</span>Flagboard</div><h1>{isSignup ? 'Create your account' : 'Welcome back'}</h1><p className="auth-copy">A simple home for your organization’s feature flags.</p><div className="auth-tabs"><button className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setMessage('') }}>Sign in</button><button className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setMessage('') }}>Register</button></div><form className="form" onSubmit={submit}>{isSignup && <><div className="field"><label htmlFor="name">Full name</label><input id="name" name="name" value={form.name} onChange={update} required /></div><div className="field"><label htmlFor="role">Account type</label><select id="role" name="role" value={form.role} onChange={update}><option value="ORG_ADMIN">Organization admin</option><option value="END_USER">End user</option></select></div><div className="field"><label htmlFor="organizationId">Organization ID</label><input id="organizationId" name="organizationId" value={form.organizationId} onChange={update} placeholder="Ask your super admin" required /></div></>}<div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" value={form.email} onChange={update} required /></div><div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" value={form.password} onChange={update} minLength="6" required /></div>{message && <p className="notice notice-error">{message}</p>}<button className="button button-primary button-block" disabled={busy}>{busy ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'}</button></form>{isSignup && <p className="auth-help">New organization? Ask a Super Admin to create it first.</p>}</section></main>
}
export default AuthScreen
