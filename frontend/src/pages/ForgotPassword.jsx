import { useState } from 'react'
import { forgotPassword } from '../services/api'

function ForgotPassword({ goToLogin }) {
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState('')

  const handleSubmit = () => {
    forgotPassword(email, newPassword)
      .then(data => setDone(data.message))
      .catch(e => setError(e.message))
  }

  return (
    <div className="form-box">
      <h2>Password bhool gaye?</h2>
      <input placeholder="Apna email" value={email}
        onChange={e => setEmail(e.target.value)} />
      <input placeholder="Naya password" type="password" value={newPassword}
        onChange={e => setNewPassword(e.target.value)} />
      {error && <p className="message">{error}</p>}
      {done && <p style={{ color: 'green', textAlign: 'center' }}>{done}</p>}
      <button onClick={handleSubmit}>Password Badlo</button>
      <p><span className="link" onClick={goToLogin}>Login pe wapas jao</span></p>
    </div>
  )
}

export default ForgotPassword