import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { submissionAnswerModuleCreateSchema } from "@/interfaces/dto/submission-answer-module.dto"

export const CreateManySubmissionAnswerModule = async ({data}: {data: submissionAnswerModuleCreateSchema}) => {
    try {
        const create = await ApiManager(`/submission-answer-module/create-many-using-base-64`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}