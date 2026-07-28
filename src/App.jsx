import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './lib/firebase'

import Login from './components/Login.jsx'
import GroupList from './components/GroupList.jsx'
import GroupRoom from './components/GroupRoom.jsx'

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  if (loading) return <p className="loading">Loading...</p>

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/groups"
        element={user ? <GroupList /> : <Navigate to="/login" />}
      />
      <Route
        path="/groups/:groupId"
        element={user ? <GroupRoom /> : <Navigate to="/login" />}
      />
      <Route path="*" element={<Navigate to={user ? '/groups' : '/login'} />} />
    </Routes>
  )
}
