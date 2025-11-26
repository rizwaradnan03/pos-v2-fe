import { useEffect, useRef } from "react";

interface MeVideoProps {
  isVideoOn: boolean;
  isMuted: boolean;
}

export default function MeVideo({ isVideoOn }: MeVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  
  useEffect(() => {
  if (!isVideoOn) return;

  navigator.mediaDevices.getUserMedia({ video: true, audio: true })
    .then(stream => {
      if (ref.current) {
        ref.current.srcObject = stream;
      }
    });

}, [isVideoOn]);


  return (
    <div className="relative aspect-square bg-black overflow-hidden rounded-lg flex items-center justify-center">
      {isVideoOn ? (
        <video
          ref={ref}
          muted
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="text-white text-center p-4">Kamera dimatikan</div>
      )}
      <div className="absolute bottom-2 left-2 text-white bg-black/50 px-2 py-1 rounded text-sm">
        Saya
      </div>
    </div>
  );
}
