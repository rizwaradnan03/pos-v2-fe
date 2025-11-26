import { ISDiscussion } from "@/interfaces/api/discussion-api-interface"
import { jwtGetAccessToken } from "@/lib/jwt"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import { io, Socket } from "socket.io-client"

const UseDiscussion = ({ lessonId }: { lessonId: string }) => {
    const socketRef = useRef<Socket | undefined>(undefined)
    const [discussions, setDiscussions] = useState<ISDiscussion[]>([])

    useEffect(() => {
        if (!lessonId) return

        const socket = io(import.meta.env.VITE_API_URL + "/discussion", {
            query: {
                lessonId: lessonId,
                access_token: jwtGetAccessToken() as string
            }
        })

        socketRef.current = socket

        socket.on('connect', () => {
            console.log("Connected To Room!")
        })

        socket.on("receive_message", (data: ISDiscussion | ISDiscussion[]) => {
            if (Array.isArray(data)) {
                setDiscussions((prev) => [...prev, ...data])
            } else {
                setDiscussions((prev) => [...prev, data])
            }

        })

        socket.on("delete_message", (data: ISDiscussion) => {
            setDiscussions((prev) =>
                prev.map((discuss) =>
                    discuss.id === data.id
                        ? { ...discuss, isActive: false }
                        : discuss
                )
            );
        })

        return () => {
            socket.disconnect()
            setDiscussions([])
        }

    }, [lessonId])

    const sendMessage = (message: string | undefined) => {
        if (!message) {
            return toast.error("Pesan harus terisi!")
        }

        socketRef.current?.emit("send", {
            lessonId,
            message
        })
    }

    const deleteMessage = (id: string) => {
        socketRef.current?.emit("delete", {
            lessonId,
            id
        })
    }

    return {
        sendMessage,
        discussions,
        deleteMessage
    }
}

export default UseDiscussion
