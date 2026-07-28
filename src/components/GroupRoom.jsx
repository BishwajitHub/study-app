import { useParams, Link } from 'react-router-dom'
import Chat from './Chat.jsx'
import VideoCall from './VideoCall.jsx'

export default function GroupRoom() {
  const { groupId } = useParams()

  return (
    <div className="room-page">
      <Link to="/groups" className="back-link">&larr; Back to groups</Link>
      <h1>Study Room</h1>

      <div className="room-layout">
        <VideoCall groupId={groupId} />
        <Chat groupId={groupId} />
      </div>
    </div>
  )
}
