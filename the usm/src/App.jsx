import React, { useEffect, useState } from 'react'
import Login from './login.jsx'
import Register from './register.jsx'
import SAdmin from './s.admin.jsx'
import UserPage from './user.jsx'
import './App.css'

const SUPER_ADMIN_EMAIL = 'admin@usm.com'

function createDefaultAdmin() {
  return {
    firstName: 'Super',
    lastName: 'Admin',
    email: SUPER_ADMIN_EMAIL,
    password: 'Admin@123',
    mobile: '9999999999',
    role: 'admin',
  }
}

function App() {
  const [route, setRoute] = useState('login')
  const [users, setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    const raw = localStorage.getItem('usm_users')
    if (raw) setUsers(JSON.parse(raw))
    else {
      const admin = createDefaultAdmin()
      localStorage.setItem('usm_users', JSON.stringify([admin]))
      setUsers([admin])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('usm_users', JSON.stringify(users))
  }, [users])

  function showToast(message, type = 'info') {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id))
    }, 3500)
  }

  function register(user) {
    const exists = users.find((u) => u.email === user.email)
    if (exists) {
      showToast('Email already registered', 'error')
      return false
    }
    const newUser = { ...user, role: 'user' }
    setUsers((u) => [...u, newUser])
    showToast('Registration successful', 'success')
    setRoute('login')
    return true
  }

  function login(email, password) {
    const u = users.find((x) => x.email === email && x.password === password)
    if (!u) {
      showToast('Invalid credentials', 'error')
      return false
    }
    setCurrentUser(u)
    showToast('Login successful', 'success')
    setRoute('dashboard')
    return true
  }

  function logout() {
    setCurrentUser(null)
    setRoute('login')
    showToast('Logged out', 'info')
  }

  function deleteUser(email) {
    if (email === SUPER_ADMIN_EMAIL) {
      showToast('Cannot remove Super Admin', 'error')
      return
    }
    setUsers((u) => u.filter((x) => x.email !== email))
    showToast('User removed', 'success')
  }

  function navigate(to) {
    setRoute(to)
  }

  return (
    <div id="app-root">
      <header className="topbar">
        <h1>User Management System</h1>
        <div className="nav">
          {currentUser ? (
            <>
              <span className="who">{currentUser.firstName} {currentUser.lastName}</span>
              <button onClick={() => logout()}>Logout</button>
            </>
          ) : (
            <>
              {route !== 'login' && <button onClick={() => navigate('login')}>Login</button>}
            </>
          )}
        </div>
      </header>

      <main>
        {route === 'login' && <Login onLogin={login} showToast={showToast} onRegisterNavigate={() => navigate('register')} />}
        {route === 'register' && <Register onRegister={register} showToast={showToast} />}
        {route === 'dashboard' && currentUser && currentUser.role === 'admin' && (
          <SAdmin users={users} onDelete={deleteUser} navigate={navigate} showToast={showToast} />
        )}
        {route === 'dashboard' && currentUser && currentUser.role !== 'admin' && (
          <UserPage user={currentUser} />
        )}
      </main>

      <div className="toast-wrap">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
