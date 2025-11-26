import { Mic, MicOff, VideoOff } from "lucide-react";
import { useEffect, useRef } from "react";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import Peer from "simple-peer";

export const ParticipantVideo = ({
  participant,
  isMainView = false,
}: {
  participant: {
    peer: Peer.Instance;
    userName: string;
    isMuted: boolean;
    isVideoOn: boolean;
    isHost: boolean;
  };
  isMainView?: boolean;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleStream = (stream: MediaStream) => {
      const hasVideo = stream.getVideoTracks().some((track) => track.enabled);
      if (videoRef.current && hasVideo && participant.isVideoOn) {
        videoRef.current.srcObject = stream;
      } else if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };

    if (participant.peer && typeof participant.peer.on === "function") {
      participant.peer.on("stream", handleStream);
    } else {
      console.warn("❌ Peer not valid for", participant.userName, participant.peer);
    }

    return () => {
      if (participant.peer && typeof participant.peer.removeListener === "function") {
        participant.peer.removeListener("stream", handleStream);
      }
    };
  }, [participant.peer]);

  return (
    <Card
      className={`relative overflow-hidden bg-black ${
        isMainView ? "aspect-video" : "aspect-square"
      }`}
    >
      {participant.isVideoOn ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center text-white text-xl font-semibold mb-2 mx-auto">
              {participant.userName || "?"}
            </div>
            <VideoOff className="w-6 h-6 text-gray-400 mx-auto" />
          </div>
        </div>
      )}

      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge
            variant={participant.isMuted ? "destructive" : "secondary"}
            className="text-xs"
          >
            {participant.isMuted ? (
              <MicOff className="w-3 h-3" />
            ) : (
              <Mic className="w-3 h-3" />
            )}
          </Badge>
          <span className="text-white text-sm font-medium bg-black/50 px-2 py-1 rounded">
            {participant.userName}
          </span>
        </div>
        {participant.isHost && (
          <Badge
            variant="outline"
            className="text-xs bg-blue-500 text-white border-blue-500"
          >
            Host
          </Badge>
        )}
      </div>
    </Card>
  );
};
