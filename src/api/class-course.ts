import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { manageCourseDition } from "@/interfaces/dto/course-edition.dto"

export const FetchFindManyClassCourseByCourseId = async ({courseId}: {courseId: string}) => {
    try {
        const fetch = await ApiManager(`/class-course/find-many-by-teacher-id-and-course-id/${courseId}`)

        return fetch.data
    } catch (error: any) {
            errorApiFunction({error: error})
    }
}

export const FetchFindManyClassCourseByStudentIdAndCourseId = async ({courseId}: {courseId: string}) => {
    try {
        const fetch = await ApiManager(`/class-course/find-many-by-student-id-and-course-id/${courseId}`)

        return fetch.data
    } catch (error: any) {
            errorApiFunction({error: error})
    }
}

export const ManageClassCourse = async ({classId, data}: {classId: string, data: manageCourseDition[]}) => {
    try {
        const manage = await ApiManager(`/class-course/manage-class-course/${classId}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}