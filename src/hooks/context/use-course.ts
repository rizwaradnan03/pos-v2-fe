import { CourseContext } from "@/contexts/course-context"
import { useContext } from "react"

export const UseCourse = () => {
    const context = useContext(CourseContext)

    if(!context){
        // return
        // toast.error("Use Course Harus Berada Didalam Context Provider")
    }

    return {...context}
}