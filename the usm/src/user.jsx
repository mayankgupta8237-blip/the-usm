import React from 'react'

export default function UserPage({ user }) {
  return (
    <div className="form">
      <h2>Welcome, {user.firstName}</h2>
      <p>Your email: {user.email}</p>
      <p>Your mobile: {user.mobile}</p>
    </div>
  )
}
