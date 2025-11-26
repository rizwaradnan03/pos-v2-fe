import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { submissionAnswerCreateSchema, SubmissionAnswerUpdateSchemaType } from "@/interfaces/dto/submission-answer.dto"
import { manageSubmissionStudentAnswerDto } from "@/interfaces/dto/submission-student-answer.dto"

export const FetchFindManySubmissionAnswerBySubmissionId = async ({submissionId}: {submissionId: string}) => {
    try {
        const fetch = await ApiManager(`/submission-answer/find-many-by-submission-id/${submissionId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateSubmissionAnswer = async ({data}: {data: submissionAnswerCreateSchema}) => {
    try {
        const create = await ApiManager(`/submission-answer`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateSubmissionAnswer = async ({id, data}: {id: string, data: SubmissionAnswerUpdateSchemaType}) => {
    try {
        const update = await ApiManager(`/submission-answer/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageSubmissionAnswer = async ({data}: {data: manageSubmissionStudentAnswerDto}) => {
    try {
        const manage = await ApiManager(`/submission-answer/manage`, {
            method: 'POST',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneSubmissionAnswer = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/submission-answer/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneSubmissionAnswerBySubmissionStudentSignId = async ({submissionStudentSignId}: {submissionStudentSignId: string}) => {
    try {
        const fetch = await ApiManager(`/submission-answer/find-by-submission-student-sign-id/${submissionStudentSignId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}