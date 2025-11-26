import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { CreateClassLevelSchemaType, UpdateClassLevelSchemaType } from "@/interfaces/dto/class-level.dto"

export const FetchFindManyClassLevelByTeacherIdAndCourseId= async ({teacherId, courseId}: {teacherId: string, courseId: string}) => {
    try {
        const fetch = await ApiManager(`/class-level/find-many-by-teacher-id-and-course-id/${teacherId}/${courseId}`)

        return fetch.data
    } catch (error: any) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyClassLevel = async () => {
    try {
        const fetch = await ApiManager(`/class-level`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateClassLevel = async ({data}: {data: CreateClassLevelSchemaType}) => {
    try {
        const create = await ApiManager(`/class-level`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateClassLevel = async ({id, data}: {id: string, data: UpdateClassLevelSchemaType}) => {
    try {
        const update = await ApiManager(`/class-level/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneClassLevel = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/class-level/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}