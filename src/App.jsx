import { useState } from 'react'
import axios from 'axios'
import './index.css'

const API_BASE = 'https://jwt.sulla.hu'

function App() {
  const [username, setUsername] = useState('user')
  const [password, setPassword] = useState('password')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [token, setToken] = useState('')
  const [protectedData, setProtectedData] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    try {
      const res = await axios.post(`${API_BASE}/api/login`, { username, password })
      if (res.data.token) {
        console.log('✅ Token:', res.data.token)
        setToken(res.data.token)
        setIsLoggedIn(true)
        setProtectedData(null)
      }
    } catch (err) {
      console.error(err)
      alert('Hibás név vagy jelszó! (user / password)')
    } finally {
      setLoading(false)
    }
  }

  const fetchProtected = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/protected`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setProtectedData(res.data)
      console.log('🔒 Védett adatok:', res.data)
    } catch (err) {
      alert('Nem sikerült lekérni a védett adatokat')
    }
  }

  const logout = () => {
    setIsLoggedIn(false)
    setToken('')
    setProtectedData(null)
  }

  return (
    <div className="login-container" style={{ borderColor: isLoggedIn ? '#22c55e' : '#ef4444' }}>
      {/* Fejléc */}
      <div className="header">
        <h1>{isLoggedIn ? '✅ Bejelentkezve' : 'Bejelentkezés'}</h1>
        <p>{isLoggedIn ? `Üdv, ${username}!` : 'Add meg a hitelesítő adataidat'}</p>
      </div>

      <div className="form">
        {!isLoggedIn ? (
          <>
            <div className="input-group">
              <label>Felhasználónév</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Jelszó</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button
              className="btn btn-login"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? 'Bejelentkezés...' : 'Bejelentkezés'}
            </button>

            <p style={{ textAlign: 'center', marginTop: '24px', color: '#6b7280', fontSize: '15px' }}>
              Próbáld: <b>user</b> / <b>password</b>
            </p>
          </>
        ) : (
          <>
            <div className="success-icon">🎉</div>

            <button className="btn btn-protected" onClick={fetchProtected}>
              🔒 Védett adatok lekérése
            </button>

            {protectedData && (
              <div className="data-box">
                <pre>{JSON.stringify(protectedData, null, 2)}</pre>
              </div>
            )}

            <button className="btn btn-logout" onClick={logout}>
              Kijelentkezés
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default App