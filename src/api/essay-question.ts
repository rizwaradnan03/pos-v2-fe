import { IFEssayQuestion } from "@/interfaces/form-interface";
import { errorApiFunction } from "@/lib/error";
import { ApiManager } from "./api-manager";
import { teacherCreateEssayQuestionSchema } from "@/interfaces/dto/essay-question.dto";

export const CreateManyEssayQuestion = async ({essayId,essayQuestions}: {essayId: string, essayQuestions: IFEssayQuestion[]}) => {
    try {
        const create = await ApiManager(`/essay-question/create-many`, {
            method: 'POST',
            data: {
                essayId: essayId,
                data: essayQuestions
            }
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageManyEssayQuestion = async ({essayId, modifiedEssayQuestions}: {essayId: string, modifiedEssayQuestions: teacherCreateEssayQuestionSchema[]}) => {
    try {
        const manage = await ApiManager(`/essay-question/manage-many/${essayId}`, {
            method: "PATCH",
            data: modifiedEssayQuestions
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyEssayQuestionByEssayId = async ({essayId}: {essayId: string}) => {
    try {
        const fetch = await ApiManager(`/essay-question/find-many-by-essay-id/${essayId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}