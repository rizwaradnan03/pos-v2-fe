import { CreateCourseSchemaType, UpdateCourseSchemaType } from "@/interfaces/dto/course.dto"
import { ApiManager } from "./api-manager"
import { errorApiFunction } from "@/lib/error"

export const FetchFindManyCourse = async () => {
    try {
        const fetch = await ApiManager(`/course`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyCourseByStudentId = async () => {
    try {
        const fetch = await ApiManager(`/course/find-many-by-student-id`)

        return fetch.data
    } catch (error: any) {
        throw error.response.data.message
    }
}

export const FetchFindManyCourseByTeacherId = async () => {
    try {
        const fetch = await ApiManager(`/course/find-many-by-teacher-id`)

        return fetch.data
    } catch (error: any) {
        errorApiFunction(error)
    }
}

export const FetchFindOneCourse = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/course/${id}`)

        return fetch.data
    } catch (error: any) {
        throw error.response.data.message
    }
}

export const CreateCourse = async ({data}: {data: CreateCourseSchemaType}) => {
    try {
       const create = await ApiManager(`/course`, {
        method: 'POST',
        data: data
       }) 

       return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateCourse = async ({id, data}: {id: string, data: UpdateCourseSchemaType}) => {
    try {
       const update = await ApiManager(`/course/${id}`, {
        method: 'PATCH',
        data: data
       }) 

       return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}