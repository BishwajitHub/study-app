import { useEffect, useRef, useState } from 'react'
import { ref, push, onValue } from 'firebase/database'
import { db, auth } from '../lib/firebase'

export default function Chat({ groupId }) {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    const messagesRef = ref(db, `groups/${groupId}/messages`)
    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val() || {}
      const list = Object.entries(data)
        .map(([id, value]) => ({ id, ...value }))
        .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
      setMessages(list)
    })
    return () => unsubscribe()
  }, [groupId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!text.trim()) return

    const messagesRef = ref(db, `groups/${groupId}/messages`)
    await push(messagesRef, {
      text,
      sender: auth.currentUser?.email || 'anonymous',
      createdAt: Date.now(),
    })
    setText('')
  }

  return (
    <div className="chat-panel">
      <div className="messages">
        {messages.map((m) => (
          <div key={m.id} className="message">
            <span className="sender">{m.sender}</span>
            <span className="text">{m.text}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={sendMessage} className="chat-input">
        <input
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}