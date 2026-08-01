import React, { useState } from 'react'

export default function Login({ onLogin, showToast, onRegisterNavigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!email || !password) {
      showToast('Please enter email and password', 'error')
      return
    }
    onLogin(email.trim(), password)
  }

  return (
    <div className="form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button type="submit">Login</button>
      </form>
      <div className="side-action">
        <button className="secondary" onClick={onRegisterNavigate}>Register</button>
      </div>
    </div>
  )
}
