import { useState } from 'react'
import { checkFeature } from '../services/api'

function EndUserDashboard({ token }) {
  const [featureKey, setFeatureKey] = useState('')
  const [result, setResult] = useState(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    setResult(null)
    try {
      setResult(await checkFeature(token, featureKey.trim()))
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  return <><section className="dashboard-intro"><p className="eyebrow">End user</p><h1>Feature access</h1><p>Check whether a feature is currently enabled for your organization.</p></section><section className="card access-card"><h2>Check a feature</h2><p className="card-subtitle">Enter the exact feature key shared by your administrator.</p><form className="form" onSubmit={submit}><div className="field"><label htmlFor="featureKey">Feature key</label><input id="featureKey" value={featureKey} onChange={(event) => setFeatureKey(event.target.value)} placeholder="NEW_DASHBOARD" required /></div>{message && <p className="notice notice-error">{message}</p>}<button className="button button-primary" disabled={busy}>{busy ? 'Checking…' : 'Check access'}</button></form>{result && <div className={`access-result ${result.enabled ? 'access-granted' : 'access-denied'}`}><span className="access-checkmark" aria-hidden="true">{result.enabled ? '✓' : '—'}</span><div><strong>{result.enabled ? 'Feature enabled' : 'Feature not enabled'}</strong><p><code>{featureKey}</code> is {result.enabled ? 'available to your organization.' : 'not available to your organization.'}</p></div></div>}</section></>
}

export default EndUserDashboard
