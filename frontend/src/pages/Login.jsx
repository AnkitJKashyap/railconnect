import { useState } from 'react'
import { loginUser } from '../services/api'

function Login({ onLogin, goToRegister, goToForgot }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
    loginUser(email, password)
      .then(user => onLogin(user))
      .catch(e => setError(e.message))
  }

  return (
    <div className="form-box">
      <h2>Login karo</h2>
      <input placeholder="Email" value={email}
        onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password}
        onChange={e => setPassword(e.target.value)} />
      {error && <p className="message">{error}</p>}
      <button onClick={handleLogin}>Login</button>
      <p><span className="link" onClick={goToForgot}>Forgot Password?</span></p>
      <p>Account nahi hai? <span className="link" onClick={goToRegister}>Register karo</span></p>
    </div>
  )
}

export default Login