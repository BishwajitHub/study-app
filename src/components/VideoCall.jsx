import { useEffect, useRef, useState } from 'react'
import AgoraRTC from 'agora-rtc-sdk-ng'
import { AGORA_APP_ID } from '../lib/agora'

// Temporary test setup — this token/channel combo is fixed
// so it works right now. It expires in 24 hours.
const TEMP_TOKEN = '007eJxTYJgaUhx7p+N0ycRLm+5bmixZVrNRNed0htS8s24BIV8K7GUVGCxSEy2TzVPN0hJTTUxMLRMtUiws01KMk42TzSxNkwzMKz2ysxoCGRnU1DlYGBkgEMRnZyhJLS4xNDJmYAAA4asfmw=='
const TEMP_CHANNEL = 'test123'

export default function VideoCall() {
  const [joined, setJoined] = useState(false)
  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)

  const clientRef = useRef(null)
  const localTracksRef = useRef({ audioTrack: null, videoTrack: null })
  const localVideoRef = useRef(null)
  const remoteContainerRef = useRef(null)

  const joinCall = async () => {
    const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' })
    clientRef.current = client

    client.on('user-published', async (user, mediaType) => {
      await client.subscribe(user, mediaType)
      if (mediaType === 'video') {
        const remoteDiv = document.createElement('div')
        remoteDiv.id = `remote-${user.uid}`
        remoteDiv.className = 'video-tile'
        remoteContainerRef.current.appendChild(remoteDiv)
        user.videoTrack.play(remoteDiv)
      }
      if (mediaType === 'audio') {
        user.audioTrack.play()
      }
    })

    client.on('user-unpublished', (user) => {
      const el = document.getElementById(`remote-${user.uid}`)
      if (el) el.remove()
    })

    await client.join(AGORA_APP_ID, TEMP_CHANNEL, TEMP_TOKEN, 0)

    const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks()
    localTracksRef.current = { audioTrack, videoTrack }
    videoTrack.play(localVideoRef.current)

    await client.publish([audioTrack, videoTrack])
    setJoined(true)
  }

  const leaveCall = async () => {
    const { audioTrack, videoTrack } = localTracksRef.current
    audioTrack?.close()
    videoTrack?.close()
    await clientRef.current?.leave()
    setJoined(false)
  }

  const toggleMic = () => {
    localTracksRef.current.audioTrack?.setEnabled(!micOn)
    setMicOn(!micOn)
  }

  const toggleCam = () => {
    localTracksRef.current.videoTrack?.setEnabled(!camOn)
    setCamOn(!camOn)
  }

  useEffect(() => {
    return () => {
      if (joined) leaveCall()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="video-panel">
      <div className="video-grid" ref={remoteContainerRef}>
        <div className="video-tile local" ref={localVideoRef} />
      </div>

      <div className="video-controls">
        {!joined ? (
          <button onClick={joinCall}>Join Call</button>
        ) : (
          <>
            <button onClick={toggleMic}>{micOn ? 'Mute' : 'Unmute'}</button>
            <button onClick={toggleCam}>{camOn ? 'Camera Off' : 'Camera On'}</button>
            <button onClick={leaveCall} className="leave">Leave</button>
          </>
        )}
      </div>
    </div>
  )
}