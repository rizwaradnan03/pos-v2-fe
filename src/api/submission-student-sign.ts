import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { submissionStudentSignUpdateSchema } from "@/interfaces/dto/submission-student-sign.dto"

export const FetchFindManySubmissionStudentSignBySubmissionId = async ({submissionId}: {submissionId: string}) => {
    try {
        const fetch = await ApiManager(`/submission-student-sign/find-many-by-submission-id/${submissionId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManySubmissionStudentSignByLessonId = async ({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/submission-student-sign/find-many-by-lesson-id-and-student-id/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneSubmissionStudentSign = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/submission-student-sign/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateSubmissionStudentSign= async ({id, data}: {id: string, data: submissionStudentSignUpdateSchema}) => {
    try {
        const fetch = await ApiManager(`/submission-student-sign/${id}`, {
            method: "PATCH",
            data: data
        })

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}