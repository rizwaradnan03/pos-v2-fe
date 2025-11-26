import { IFQuizAnswer } from "@/interfaces/form-interface";
import { ApiManager } from "./api-manager";
import { errorApiFunction } from "@/lib/error";

export const CreateManyQuizAnswer = async ({quizAnswers}: {quizAnswers: IFQuizAnswer[][]}) => {
    try {
        const create = await ApiManager('/quiz-answer/create-many', {
            method: 'POST',
            data: {
                data: quizAnswers
            }
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})   
    }
}

export const UpdateManyQuizAnswer = async ({data}: {data: IFQuizAnswer[][]}) => {
    try {

        console.log("data yang ingin dikirim ", data)
        const update = await ApiManager(`/quiz-answer/update-many`, {
            method: 'POST',
            data: {
                data: data,
            }
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}