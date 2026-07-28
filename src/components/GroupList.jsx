import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ref, push, onValue } from 'firebase/database'
import { db, auth } from '../lib/firebase'

export default function GroupList() {
  const [groups, setGroups] = useState([])
  const [newGroupName, setNewGroupName] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const groupsRef = ref(db, 'groups')
    const unsubscribe = onValue(groupsRef, (snapshot) => {
      const data = snapshot.val() || {}
      const list = Object.entries(data)
        .map(([id, value]) => ({ id, ...value }))
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
      setGroups(list)
    })
    return () => unsubscribe()
  }, [])

  const createGroup = async (e) => {
    e.preventDefault()
    if (!newGroupName.trim()) return

    const groupsRef = ref(db, 'groups')
    await push(groupsRef, {
      name: newGroupName,
      createdAt: Date.now(),
      createdBy: auth.currentUser?.email || 'anonymous',
    })
    setNewGroupName('')
  }

  return (
    <div className="page">
      <h1>Your Study Groups</h1>
      <form onSubmit={createGroup} className="new-group-form">
        <input
          placeholder="New group name (e.g. Physics Finals Prep)"
          value={newGroupName}
          onChange={(e) => setNewGroupName(e.target.value)}
        />
        <button type="submit">Create Group</button>
      </form>
      <ul className="group-list">
        {groups.map((group) => (
          <li key={group.id} onClick={() => navigate(`/groups/${group.id}`)}>
            {group.name}
          </li>
        ))}
        {groups.length === 0 && <p>No groups yet — create one above.</p>}
      </ul>
    </div>
  )
}