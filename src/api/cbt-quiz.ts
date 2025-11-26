import { createCbtQuizDto, updateCbtQuizDto } from "@/interfaces/dto/cbt-quiz.dto"
import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const CreateCbtQuiz = async ({data}: {data: createCbtQuizDto}) => {
    try {
        const create = await ApiManager(`/cbt-quiz`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneCbtQuizByCbtPackageId = async ({cbtPackageId}: {cbtPackageId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-quiz/find-one-by-cbt-package-id/${cbtPackageId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateCbtQuiz = async ({id, data}: {id: string, data: updateCbtQuizDto}) => {
    try {
        const update = await ApiManager(`/cbt-quiz/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneCbtQuiz = async ({cbtQuizId}: {cbtQuizId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-quiz/${cbtQuizId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}