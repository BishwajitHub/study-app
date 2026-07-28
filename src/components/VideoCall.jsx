import { useEffect, useRef, useState } from 'react'
import AgoraRTC from 'agora-rtc-sdk-ng'
import { AGORA_APP_ID } from '../lib/agora'

export default function VideoCall({ groupId }) {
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

    // Whenever a remote user turns on video/audio, show/play it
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

    // channel name = the study group's id, so everyone in the same
    // group joins the same call room
    await client.join(AGORA_APP_ID, groupId, null, null)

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
      // clean up if the component unmounts while in a call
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
