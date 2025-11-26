import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { createAttendanceDto, updateAttendanceDto } from "@/interfaces/dto/attendance.dto"

export const CreateAttendance = async ({data}: {data: createAttendanceDto}) => {
    try {
        const create = await ApiManager('/attendance', {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateAttendance = async ({id, data}: {id: string, data: updateAttendanceDto}) => {
    try {
        const create = await ApiManager(`/attendance/${id}`, {
            method: 'PATCH',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneAttendanceById = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/attendance/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneAttendanceByLessonId = async ({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/attendance/find-one-by-lesson-id/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyAttendanceByLessonId = async ({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/attendance/find-many-by-lesson-id/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}