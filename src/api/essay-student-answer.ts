import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { essayStudentAnswerCheckDto, essayStudentAnswerUpdateSchema } from "@/interfaces/dto/essay-student-answer.dto"

const baseUrl = "/essay-student-answer"

export const UpdateManyEssayStudentAnswer = async ({essayStudentSignId, data}: {essayStudentSignId: string, data: essayStudentAnswerUpdateSchema[]}) => {
    try {

        const update = await ApiManager(`${baseUrl}/update-many/${essayStudentSignId}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyEssayStudentAnswerByEssayStudentSignIdForCheck = async ({essayStudentSignId}: {essayStudentSignId: string}) => {
    try {
       const fetch = await ApiManager(`${baseUrl}/find-many-by-essay-student-sign-id-for-check/${essayStudentSignId}`)

        return fetch.data 
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateManyEssayStudentAnswerWithCheck = async ({id, data}: {id: string, data: essayStudentAnswerCheckDto[]}) => {
    try {
        const update = await ApiManager(`${baseUrl}/update-many-with-check/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}