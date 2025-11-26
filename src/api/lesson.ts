import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { manageLessonDto } from "@/interfaces/dto/lesson.dto"

export const CreateLesson = async ({data}: {data: manageLessonDto}) => {
    try {
        const create = await ApiManager(`/lesson`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateLesson = async ({id, data}: {id: string, data: manageLessonDto}) => {
    try {
        const update = await ApiManager(`/lesson/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyLessonByClasCourseId = async ({classCourseId}: {classCourseId: string}) => {
    try {
        const fetch = await ApiManager(`/lesson/find-many-by-class-course-id/${classCourseId}`)

        return fetch.data
    } catch (error: any) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyLessonByCourseId = async ({courseId}: {courseId: string}) => {
    try {
        const fetch = await ApiManager(`/lesson/find-many-by-course-id/${courseId}`)
        
        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneLesson = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/lesson/${id}`)
        
        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}