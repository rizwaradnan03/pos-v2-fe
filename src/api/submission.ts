import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { createSubmissionDto, updateSubmissionDto } from "@/interfaces/dto/submission.dto"

export const CreateSubmission = async ({data}: {data: createSubmissionDto}) => {
    try {
        const create = await ApiManager(`/submission`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateSubmission = async ({id, data}: {id: string, data: updateSubmissionDto}) => {
    try {
        const update = await ApiManager(`/submission/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManySubmissionByLessonId = async({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/submission/find-many-by-lesson-id/${lessonId}`)
    
        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneSubmission = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/submission/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}