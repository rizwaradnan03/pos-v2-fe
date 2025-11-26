import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { createEssayDto, updateEssayDto } from "@/interfaces/dto/essay.dto"

export const CreateEssay = async ({data}: {data: createEssayDto}) => {
    try {
        const create = await ApiManager(`/essay/`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateEssay = async ({id, data}: {id: string, data: updateEssayDto}) => {
    try {
        const update = await ApiManager(`/essay/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyEssayByLessonId = async({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/essay/find-many-by-lesson-id/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneEssay = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/essay/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneEssayWithEssayQuestion = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/essay/find-one-with-essay-question/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}