import React from 'react'

export default function SAdmin({ users, onDelete, navigate, showToast }) {
  return (
    <div className="user-list">
      <h2>Super Admin Dashboard</h2>
      <p>Manage users below</p>
      {users.map((u) => (
        <div className="user-row" key={u.email}>
          <div>
            <strong>{u.firstName} {u.lastName}</strong>
            <div>{u.email} • {u.mobile} • {u.role}</div>
          </div>
          <div>
            <button onClick={() => { navigator.clipboard.writeText(u.email); showToast('Email copied', 'info') }}>Copy Email</button>
            {u.role !== 'admin' && <button onClick={() => onDelete(u.email)}>Delete</button>}
          </div>
        </div>
      ))}
    </div>
  )
}
