import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import Peer from "simple-peer/simplepeer.min.js";
import { jwtGetAccessToken, jwtGetDecodedAccessToken } from "@/lib/jwt";

export interface PeerData {
  socketId: string;
  userId: string;
  userName: string;
  isMuted: boolean;
  isHost: boolean;
  isVideoOn: boolean;
  peer: Peer.Instance;
}

export const useMeeting = ({ lessonId }: { lessonId: string }) => {
  const socketRef = useRef<Socket>();
  const userVideo = useRef<HTMLVideoElement>(null);
  const [peers, setPeers] = useState<PeerData[]>([]);
  const peersRef = useRef<Map<string, Peer.Instance>>(new Map());
  const streamRef = useRef<MediaStream>();
  const [me, setMe] = useState<PeerData>()

  const decodedToken = jwtGetDecodedAccessToken();
  const myUserId = decodedToken?.id;

  const createPeer = (toSocketId: string, stream: MediaStream): Peer.Instance => {
    const peer = new Peer({ initiator: true, trickle: false, stream });

    peer.on("signal", (signal: any) => {
      socketRef.current?.emit("sending-signal", {
        to: toSocketId,
        lessonId,
        signal,
      });
    });

    // ✅ Tambahkan ini
    peer.on("stream", (remoteStream) => {
      console.log("🔥 [initiator] stream received from peer", toSocketId, remoteStream);
    });

    return peer;
  };


  useEffect(() => {
    const token = jwtGetAccessToken();
    if (!token || !lessonId || !myUserId) return;

    const init = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (userVideo.current) userVideo.current.srcObject = stream;

      const socket = io(import.meta.env.VITE_API_URL + "/meeting", {
        query: { lessonId, access_token: token },
        autoConnect: true,
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 1000,
        transports: ["websocket"],
      });
      socketRef.current = socket;

      socket.on("connect", () => {
        console.log("✅ Connected as:", socket.id);
      });

      socket.on('first-join', (meData: { userId: string, userName: string, isHost: boolean, isMuted: boolean, isVideoOn: boolean }) => {
        const peer = new Peer({ initiator: false, trickle: false, stream: streamRef.current! });
        setMe({
          socketId: socket.id as string,
          peer,
          ...meData
        });
      });


      socket.on("all-users", (users: { socketId: string; userId: string, userName: string, isMuted: boolean, isHost: boolean, isVideoOn: boolean }[]) => {
        users.forEach(({ socketId, userId, userName, isHost, isMuted, isVideoOn }) => {
          if (userId === myUserId || peersRef.current.has(userId)) return;
          const peer = createPeer(socketId, stream);
          peersRef.current.set(userId, peer);
          setPeers((prev) => [...prev, { socketId, userId, peer, userName, isMuted, isHost, isVideoOn }]);
        });
      });

      // socket.on("user-joined", ({ signal, callerId, userId, userName, isMuted, isHost, isVideoOn }) => {
      //   if (userId === myUserId || peersRef.current.has(userId)) return;

      //   const peer = new Peer({ initiator: false, trickle: false, stream });

      //   // ✅ Tambahkan ini:
      //   peer.on("stream", (remoteStream) => {
      //     console.log("🔥 [receiver] stream received from peer", userName, remoteStream);
      //   });

      //   peer.on("signal", (returnSignal: any) => {
      //     socket.emit("returning-signal", { signal: returnSignal, callerId, lessonId });
      //   });

      //   peer.signal(signal);
      //   peersRef.current.set(userId, peer);
      //   setPeers((prev) => [...prev, { socketId: callerId, userId, peer, userName: userName, isMuted, isHost, isVideoOn }]);
      // });

      // socket.on("user-joined", ({ signal, callerId, userId, userName, isMuted, isHost, isVideoOn }) => {
      //   if (userId === myUserId || peersRef.current.has(userId)) return;

      //   const peer = new Peer({
      //     initiator: false, // karena user lama menerima signal duluan
      //     trickle: false,
      //     stream: streamRef.current!,
      //   });

      //   peer.on("signal", (returnSignal) => {
      //     // ⬅️ balas sinyal ke user baru
      //     socketRef.current?.emit("returning-signal", {
      //       signal: returnSignal,
      //       callerId,
      //       lessonId,
      //     });
      //   });

      //   peer.on("stream", (remoteStream) => {
      //     console.log("🔥 [receiver] stream received from peer", userName, remoteStream);
      //   });

      //   peer.signal(signal); // kirim signal dari user baru ke peer ini

      //   peersRef.current.set(userId, peer);
      //   setPeers((prev) => [...prev, { socketId: callerId, userId, peer, userName, isMuted, isHost, isVideoOn }]);
      // });

      socket.on("user-joined", ({ signal, callerId, userId, userName, isMuted, isHost, isVideoOn }) => {
        if (userId === myUserId || peersRef.current.has(userId)) return;

        const peer = new Peer({ initiator: false, trickle: false, stream: streamRef.current! });

        peer.on("signal", (returnSignal: any) => {
          // ⬅️ INI DIA! User lama mengirim signal ke user baru
          socket.emit("returning-signal", {
            signal: returnSignal,
            callerId,       // socketId dari user baru
            lessonId,
          });
        });

        peer.signal(signal);

        peersRef.current.set(userId, peer);
        setPeers((prev) => [...prev, {
          socketId: callerId,
          userId,
          peer,
          userName,
          isMuted,
          isHost,
          isVideoOn
        }]);
      });


      socket.on("receiving-returned-signal", ({ signal, responserId }) => {
        const peer = peersRef.current.get(responserId);
        if (peer) peer.signal(signal);
      });

      socket.on("receive-status", (incoming: Omit<PeerData, "peer">) => {
        setPeers((prevPeers) => prevPeers.map((prevData) => {
          if (prevData.userId == incoming.userId) {
            return { ...prevData, ...incoming }
          }

          return prevData
        }))
      })

      socket.on("user-left", ({ userId }) => {
        const peer = peersRef.current.get(userId);
        if (peer) peer.destroy();
        peersRef.current.delete(userId);
        setPeers((prev) => prev.filter((p) => p.userId !== userId));
      });
    };

    init();

    return () => {
      peersRef.current.forEach((peer) => peer.destroy());
      socketRef.current?.disconnect();
    };
  }, [lessonId]);

  const onChangeMic = () => {
    if (!me || !streamRef.current) return;

    const audioTracks = streamRef.current.getAudioTracks();
    audioTracks.forEach((track) => {
      track.enabled = me.isMuted;
    });

    socketRef.current?.emit("update-status", {
      lessonId,
      userId: me.userId,
      updates: {
        isMuted: !me.isMuted,
      },
    });

    setMe(prev => prev ? { ...prev, isMuted: !prev.isMuted } : prev);
  };

  const onChangeVideo = () => {
    if (!me || !streamRef.current) return;

    const videoTracks = streamRef.current.getVideoTracks();
    videoTracks.forEach((track) => {
      track.enabled = !me.isVideoOn;
    });

    socketRef.current?.emit("update-status", {
      lessonId,
      userId: me.userId,
      updates: {
        isVideoOn: !me.isVideoOn,
      },
    });

    setMe(prev => prev ? { ...prev, isVideoOn: !prev.isVideoOn } : prev);
  };

  return { userVideo, peers, me, onChangeMic, onChangeVideo, };
};