import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const FetchFindManyClassCourseByTeacherIdAndCourseId = async ({teacherId, courseId}: {teacherId: string, courseId: string}) => {
    try {
        const fetch = await ApiManager(`/class-course/teacher-take-course/${courseId}/${teacherId}`)

        return fetch.data
    } catch (error: any) {
        errorApiFunction(error)
    }
}