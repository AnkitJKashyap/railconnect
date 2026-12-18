import { useState } from 'react'
import { registerUser } from '../services/api'

function Register({ onLogin, goToLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' })
  const [error, setError] = useState('')

  const change = (field, value) => setForm({ ...form, [field]: value })

  const handleRegister = () => {
    registerUser(form)
      .then(user => onLogin(user))
      .catch(e => setError(e.message))
  }

  return (
    <div className="form-box">
      <h2>Create Account</h2>
      <input placeholder="Full name" value={form.name}
        onChange={e => change('name', e.target.value)} />
      <input placeholder="Email" value={form.email}
        onChange={e => change('email', e.target.value)} />
      <input placeholder="Phone number" value={form.phone}
        onChange={e => change('phone', e.target.value)} />
      <input placeholder="Password" type="password" value={form.password}
        onChange={e => change('password', e.target.value)} />
      {error && <p className="message">{error}</p>}
      <button onClick={handleRegister}>Register</button>
      <p>Already have an account? <span className="link" onClick={goToLogin}>Login</span></p>
    </div>
  )
}

export default Register