import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

const ApiPrefix = '/essay-student-sign'

export const FetchFindManyEssayStudentSignByLessonId = async ({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-many-by-lesson-id-and-student-id/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneEssayStudentSignById = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneStudentSignEssays = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-many-essays/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyStudentEssaysById = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-many-student-essays/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyEssayStudentSignByEssayId = async ({essayId}: {essayId: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-many-by-essay-id/${essayId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneQuizStudentSignByStudentIdAndEssayId = async ({essayId}: {essayId: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-one-by-student-id-and-essay-id/${essayId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}