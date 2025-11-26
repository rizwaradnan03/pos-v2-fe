import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export const UseSynchronizeCourse = () => {
    const navigate = useNavigate()

    useEffect(() => {
        console.log('navigate nya berubah')
    }, [navigate])
}