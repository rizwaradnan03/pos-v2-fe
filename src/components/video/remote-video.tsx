import { useEffect, useRef, useState } from "react";
import Peer from "simple-peer";

interface RemoteVideoProps {
  peer: Peer.Instance;
  userName: string;
  isVideoOn: boolean;
  isMuted: boolean;
}

export default function RemoteVideo({ peer, userName, isVideoOn, isMuted }: RemoteVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    const handleStream = (stream: MediaStream) => {
      console.log("🎥 [RemoteVideo] stream masuk:", stream);
      setRemoteStream(stream);
    };

    peer.on("stream", handleStream);

    return () => {
      peer.removeListener("stream", handleStream);
    };
  }, [peer]);


  useEffect(() => {
    if (ref.current && remoteStream) {
      console.log("✅ ref sudah siap, assign srcObject");
      ref.current.srcObject = remoteStream;
    }
  }, [remoteStream]);


  useEffect(() => {
    if (ref.current && ref.current.srcObject) {
      const stream = ref.current.srcObject as MediaStream;
      stream.getAudioTracks().forEach(track => {
        track.enabled = !isMuted;
      });
    }
  }, [isMuted]);

  return (
    <div className="relative aspect-square bg-black overflow-hidden rounded-lg">
      {isVideoOn ? (
        <video
          ref={ref}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
          muted={false}
        />
      ) : (
        <div className="w-full h-full bg-black flex items-center justify-center text-white text-4xl font-semibold">
          {userName.charAt(0).toUpperCase()}
        </div>
      )}

      <div className="absolute bottom-2 left-2 text-white bg-black/50 px-2 py-1 rounded text-sm">
        {userName}
      </div>
    </div>
  );
}
