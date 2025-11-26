import { useEffect, useRef } from "react"

export const CbtVideo = ({ stream }: { stream: MediaStream }) => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
      videoRef.current.play().catch(err => {
      console.error("Video play blocked:", err)
    })
      console.log("video tracks:", stream.getVideoTracks())
    }
  }, [stream])

  console.log("video ref : ", videoRef)

  return (
    <video
      ref={videoRef}
      muted
      autoPlay
      playsInline
      className="w-full h-full object-cover"
    />
  )
}
