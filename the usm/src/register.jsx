import React, { useState } from 'react'

const mobileValid = (m) => /^[6-9][0-9]{9}$/.test(m)
const passwordValid = (p) => {
  if (p.length < 6) return false
  if (!/[A-Z]/.test(p)) return false
  if (!/[a-z]/.test(p)) return false
  if (!/[0-9]/.test(p)) return false
  if (!/[^A-Za-z0-9]/.test(p)) return false
  return true
}

export default function Register({ onRegister, showToast }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [mobile, setMobile] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const first = firstName.trim()
    const last = lastName.trim()
    const nameRe = /^[A-Za-z]+$/
    if (!first || !last) { showToast('Enter full name', 'error'); return }
    if (!nameRe.test(first) || !nameRe.test(last)) { showToast('First and last name must contain only letters A-Z', 'error'); return }
    if (!email.includes('@')) { showToast('Invalid email', 'error'); return }
    if (!mobileValid(mobile)) { showToast('Invalid mobile (must start 6-9 and be 10 digits)', 'error'); return }
    if (!passwordValid(password)) { showToast('Password must be 6+ chars, upper, lower, number, special', 'error'); return }
    if (password !== confirm) { showToast('Passwords do not match', 'error'); return }

    const ok = onRegister({ firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim(), password, mobile })
    if (ok) {
      setFirstName('')
      setLastName('')
      setEmail('')
      setPassword('')
      setConfirm('')
      setMobile('')
    }
  }

  return (
    <div className="form">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>First Name</label>
        <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />

        <label>Last Name</label>
        <input value={lastName} onChange={(e) => setLastName(e.target.value)} />

        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Mobile Number</label>
        <input value={mobile} onChange={(e) => setMobile(e.target.value)} />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <label>Confirm Password</label>
        <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />

        <button type="submit">Register</button>
      </form>
    </div>
  )
}
