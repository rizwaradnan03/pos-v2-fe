import { RoleEnum } from "@/interfaces/enums/role.enum"
import { jwtGetAccessToken, jwtGetDecodedAccessToken } from "@/lib/jwt"
import { useEffect, useRef, useState } from "react"
import { io, Socket } from "socket.io-client"
import Peer from "simple-peer/simplepeer.min.js"
import toast from "react-hot-toast"

interface RoomCbt {
  userId: string
  userName: string
  role: RoleEnum
  socketId: string
}

export const UseCbt = ({ companySetupId }: { companySetupId?: string } = {}) => {
  const socketRef = useRef<Socket | null>(null)
  const [rooms, setRooms] = useState<RoomCbt[]>([])
  const [remoteStreams, setRemoteStreams] = useState<{ socketId: string; stream: MediaStream }[]>([])
  const peersRef = useRef<Map<string, Peer.Instance>>(new Map())
  const streamRef = useRef<MediaStream>()

  const decodedToken = jwtGetDecodedAccessToken()
  const token = jwtGetAccessToken()

  const createPeer = (toSocketId: string, stream?: MediaStream): Peer.Instance => {
    let peer: Peer.Instance
    if (stream) {
      peer = new Peer({ initiator: true, trickle: false, stream })
    } else {
      peer = new Peer({ initiator: true, trickle: false })
    }

    peer.on("signal", (signal: any) => {
      socketRef.current?.emit("sending-offer", {
        to: toSocketId,
        signal
      })
    })

    peer.on("stream", (remoteStream) => {
      console.log("🔥 [initiator] stream received from peer", toSocketId, remoteStream);

      setRemoteStreams((prev) => [
        ...prev.filter((p) => p.socketId !== toSocketId),
        { socketId: toSocketId, stream: remoteStream }
      ])
    });

    return peer
  }

  useEffect(() => {
    const init = async () => {
      if (decodedToken?.role === "STUDENT" && !streamRef.current) {
        try {
          const stream = await navigator.mediaDevices.getDisplayMedia({ video: true })
          streamRef.current = stream
        } catch (err) {
          console.error("User canceled or error:", err)
        }
      }
    }

    init()

    return () => {
      socketRef.current?.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!decodedToken || !token) {
      toast.error("Token Tidak Ditemukan!")

      return
    }

    const init = async () => {
      const socket = io(import.meta.env.VITE_API_URL + "/cbt", {
        query: decodedToken.role === "ADMIN" ? {
          access_token: token,
          companySetupId: companySetupId
        } : {
          access_token: token
        },
        autoConnect: true,
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 1000,
        transports: ["websocket"],
      })

      socketRef.current = socket

      socket.on("connect", () => {
        console.log("Connected To Cbt Room!")
      })

      socket.on("other-joined", (data: RoomCbt) => {
        if (data.role == "ADMIN" && decodedToken.role == "ADMIN") return
        if (data.userId == decodedToken.id) return

        setRooms((prev) => prev.filter((p) => p.userId != data.userId))

        const peer = decodedToken.role === "ADMIN" ? createPeer(data.socketId) : createPeer(data.socketId, streamRef.current)
        peersRef.current.set(data.socketId, peer)
      })

      socket.on("receiving-offer", (data: { signal: any, callerId: string }) => {
        let peer: Peer.Instance

        peer = new Peer({
          initiator: false,
          trickle: false,
          stream: decodedToken.role === "STUDENT" ? streamRef.current : undefined
        })

        peer.on("signal", (returnSignal: any) => {
          socket.emit("returning-offer", {
            signal: returnSignal,
            callerId: data.callerId
          })
        })

        peer.on("stream", (remoteStream) => {
          if (decodedToken.role == "ADMIN") {

            console.log("Tracks:", remoteStream.getVideoTracks())
            setRemoteStreams((prev) => [
              ...prev.filter((p) => p.socketId !== data.callerId),
              { socketId: data.callerId, stream: remoteStream }
            ])
          }

        })

        peer.signal(data.signal)
        peersRef.current.set(data.callerId, peer)
      })

      socket.on("receive-returning-offer", (data: { signal: any, callerId: string }) => {
        const peer = peersRef.current.get(data.callerId)

        if (peer) {
          if (decodedToken.role == "ADMIN") {
            peer?.on("stream", (remoteStream) => {
              setRemoteStreams((prev) => [
                ...prev.filter((p) => p.socketId !== data.callerId),
                { socketId: data.callerId, stream: remoteStream }
              ])
            })
          }

          peer.signal(data.signal)
        }
      })
    }

    init()

    return () => {

      peersRef.current.forEach(peer => peer.destroy())
      peersRef.current.clear()
    }
  }, [companySetupId])

  console.log("isi remote stream : ", remoteStreams)

  return { remoteStreams }
}
