import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { attendanceStudentManageDto, attendanceStudentUpdateSchema } from "@/interfaces/dto/attendance-student.dto"

export const FetchFindManyAttendanceStudentByAttendanceId = async({attendanceId}: {attendanceId: string}) => {
    try {
        const fetch = await ApiManager(`/attendance-student/find-many-by-attendance-id/${attendanceId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyAttendanceStudentByLessonIdAndStudentId = async ({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/attendance-student/find-many-by-lesson-id-and-student-id/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneAttendanceStudentLoggedById = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/attendance-student/find-logged-by-id/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateAttendanceStudentByStudentId = async (id: string, data: attendanceStudentUpdateSchema) => {
    try {
        const fetch = await ApiManager(`/attendance-student/${id}`, {
            method: "PATCH",
            data: data
        })

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateAttended = async ({id}: {id: string}) => {
    try {
        const attended = await ApiManager(`/attendance-student/attended/${id}`)

        return attended.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageAttendanceStudent = async ({id, data}: {id: string, data: attendanceStudentManageDto}) => {
    try {
        const manage = await ApiManager(`/attendance-student/manage/${id}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}