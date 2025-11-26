import { RoomContext } from "@/contexts/room-context"
import { useContext } from "react"

export const UseRoom = () => {
    const context = useContext(RoomContext)

    if(!context){
        throw new Error("Page Must Be Within The Room Context")
    }

    return {...context}
}