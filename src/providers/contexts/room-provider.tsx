// import { RoomContext } from '@/contexts/room-context'
// import { TReactNode } from '@/types/htmlType'
// import Peer from 'peerjs'
// import { useEffect, useRef, useState } from 'react'
// import toast from 'react-hot-toast'
// import { useNavigate } from 'react-router-dom'
// import socketIOClient, { Socket } from "socket.io-client"

// const RoomProvider = ({ children }: { children: TReactNode }) => {
//   const [roomId, setRoomId] = useState<string | null>(null)
//   const me = useRef<Peer | null>(null)
//   const [websocket, setWebsocket] = useState<Socket | null>(null)
//   const [stream, setStream] = useState<MediaStream | null>(null)
//   const [peers, setPeers] = useState<{peerId: string, name: string, stream: MediaStream | null}[]>([])

//   const navigate = useNavigate()

//   const createRoom = () => {
//     if(!websocket){
//       return
//     }

//     websocket.emit('create-room', {peerId: websocket.id})

//     websocket.on('on-success-join', (data: any) => {
//       console.log("hasil create room ", data.roomId)
//       setRoomId(data.roomId)
//       navigate(`/meeting/room/${data.roomId}`)

//     })
//   }

//   const joinRoom = (roomCode: string, name: string) => {
//     if(!websocket)return

//     websocket.emit('join-room', {roomId: roomCode, peerId: websocket.id, name: name})

//     websocket.on('on-users-in-room', (data: any) => {
//       const usersInRoom = data.usersInRoom
//       setPeers((prevPeers) => [...prevPeers, ...usersInRoom])
//     })

//     websocket.on('on-success-join', (data: any) => {
//       console.log("berhasil join roosm ", data.roomId)
//       navigate(`/meeting/room/${data.roomId}`)
//     })

//     websocket.on('on-room-not-found', (data: any) => {
//       toast.error(data.message)
//     })
//   }

//   useEffect(() => {
//     const socket = socketIOClient(import.meta.env.VITE_API_URL)
//     socket.on('connect', () => console.log("Connected"))

//     setWebsocket(socket)

//     return () => {
//       socket.disconnect()
//     }

//   }, [])

//   useEffect(() => {
//     if(!me.current){
//       me.current = new Peer()
//     }
//     navigator.mediaDevices.getUserMedia({video: true, audio: true}).then((stream) => {
//       setStream(stream)

//       // me.current?.on('call', (call) => {
//       //   call.answer(stream)

//       //   // call.on('stream', (peerStream) => {
//       //   //   setPeers((prevPeers) => [...prevPeers, {peerId: call.peer, socketId: websocket.id}])
//       //   // })
//       // })
//     })

//     return () => {
//       me.current?.destroy()
//       // websocket.disconnect()
//     }
//   }, [])


//   useEffect(() => {
//     if(!websocket) return
//     websocket.on('on-user-joined', (data: any) => {
//       const call = me.current?.call(data.peerId, stream!)
//       console.log("call nya ", call)

//       setPeers((prevPeers) => {
//         let tempArr: {peerId: string, name: string, stream: MediaStream | null}[] = []

//         for(let i = 0;i < prevPeers.length;i++){
//           let isSame = false

//           for(let j = 0;j < tempArr.length;j++){
//             if(prevPeers[i].peerId == tempArr[j].peerId){
//               isSame = true
//               break
//             }
//           }

//           if(!isSame){
//             tempArr.push(prevPeers[i])
//           }
//         }

//         // console.log("data nyah kont", data)

//         let isAlreadyExist = false
//         for(let i = 0; i < tempArr.length;i++){
//           if(tempArr[i].peerId == data.peerId){
//             isAlreadyExist = true
//             break
//           }
//         }

//         if(!isAlreadyExist){
//           tempArr.push({
//             peerId: data.peerId, name: data.name,
//             stream: null
//           })
//         }

//         return tempArr
//       })
//     })
//   }, [stream])

//   return (
//     <RoomContext.Provider value={{ websocket, roomId, setRoomId, me, createRoom, joinRoom, stream, setStream, peers, setPeers }}>
//       {children}
//     </RoomContext.Provider>
//   )
// }

// export default RoomProvider

import { RoomContext } from '@/contexts/room-context'
import { TReactNode } from '@/types/htmlType'
import Peer from 'peerjs'
import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import socketIOClient, { Socket } from "socket.io-client"

const RoomProvider = ({ children }: { children: TReactNode }) => {
  const [roomId, setRoomId] = useState<string | null>(null)
  const me = useRef<Peer | null>(null)
  const [websocket, setWebsocket] = useState<Socket | null>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [peers, setPeers] = useState<{ peerId: string, name: string, stream: MediaStream | null }[]>([])

  const navigate = useNavigate()

  const createRoom = () => {
    if (!websocket) {
      return
    }

    websocket.emit('create-room', { peerId: websocket.id })

    websocket.on('on-success-join', (data: any) => {
      console.log("hasil create room ", data.roomId)
      setRoomId(data.roomId)
      navigate(`/meeting/room/${data.roomId}`)
    })
  }

  const joinRoom = (roomCode: string, name: string) => {
    if (!websocket) return

    websocket.emit('join-room', { roomId: roomCode, peerId: websocket.id, name: name })

    websocket.on('on-users-in-room', (data: any) => {
      const usersInRoom = data.usersInRoom
      setPeers((prevPeers) => [...prevPeers, ...usersInRoom])
    })

    websocket.on('on-success-join', (data: any) => {
      console.log("berhasil join room ", data.roomId)
      navigate(`/meeting/room/${data.roomId}`)
    })

    websocket.on('on-room-not-found', (data: any) => {
      toast.error(data.message)
    })
  }

  useEffect(() => {
    const socket = socketIOClient(import.meta.env.VITE_API_URL)
    socket.on('connect', () => console.log("Connected"))
    setWebsocket(socket)

    return () => {
      socket.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!me.current) {
      me.current = new Peer()
    }

    navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then((stream) => {
      setStream(stream)
    })
  }, [])

  // console.log("stream nyah ", stream)

  useEffect(() => {
    if (!websocket) return;
    if (!me) return;
    if (!stream) return;

    // Ketika user lain bergabung ke room
    websocket.on('on-user-joined', (data: any) => {
      const call = me.current?.call(data.peerId, stream!);  // Panggil peer yang baru bergabung
      console.log("telepon ", call);

      setPeers((prevPeers) => {
        const tempArr = [...prevPeers];
        if (!tempArr.some(peer => peer.peerId === data.peerId)) {
          tempArr.push({ peerId: data.peerId, name: data.name, stream: null });
        }
        return tempArr;
      });
    });
  }, [stream]);

  useEffect(() => {
    if (!stream) return;

    // Mendengarkan panggilan masuk
    me.current?.on('call', (call) => {
      console.log("Panggilan masuk...");

      // Menjawab panggilan dengan stream lokal
      call.answer(stream);

      // Mendapatkan stream dari peer dan memperbarui peers
      call.on('stream', (peerStream: MediaStream) => {
        setPeers((prevPeers) => {
          // Gunakan for loop untuk memeriksa duplikasi peers dan update stream
          let tempArr: { peerId: string, name: string, stream: MediaStream | null }[] = [];

          // Menyalin peers lama, tanpa duplikasi
          for (let i = 0; i < prevPeers.length; i++) {
            let isSame = false;

            // Cek duplikasi berdasarkan peerId
            for (let j = 0; j < tempArr.length; j++) {
              if (prevPeers[i].peerId === tempArr[j].peerId) {
                isSame = true;
                break;
              }
            }

            if (!isSame) {
              tempArr.push(prevPeers[i]);
            }
          }

          // Update state peers dengan stream baru untuk peer yang melakukan panggilan
          let isAlreadyExist = false;
          for (let i = 0; i < tempArr.length; i++) {
            if (tempArr[i].peerId === call.peer) {
              isAlreadyExist = true;
              break;
            }
          }

          if (!isAlreadyExist) {
            tempArr.push({
              peerId: call.peer,
              name: call.peer,  // Nama bisa disesuaikan, bergantung pada aplikasi Anda
              stream: peerStream,  // Menambahkan stream yang diterima
            });
          }

          return tempArr;
        });
      });
    });
  }, [stream]);

  console.log("peersz ", peers)

  return (
    <RoomContext.Provider value={{ websocket, roomId, setRoomId, me, createRoom, joinRoom, stream, setStream, peers, setPeers }}>
      {children}
    </RoomContext.Provider>
  )
}

export default RoomProvider
