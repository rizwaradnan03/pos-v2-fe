import { IFQuizQuestion } from "@/interfaces/form-interface";
import { errorApiFunction } from "@/lib/error";
import { ApiManager } from "./api-manager";
import { QuizQuestionDto } from "@/interfaces/dto/quiz-question-dto";

export const CreateManyQuizQuestion = async ({quizId, quizQuestions}: {quizId: string, quizQuestions: IFQuizQuestion[]}) => {
    try {
        const create = await ApiManager('/quiz-question/create-many', {
            method: 'POST',
            data: {
                quizId: quizId,
                data: quizQuestions
            }
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyQuizQuestionByQuizId = async ({quizId}: {quizId: string}) => {
    try {
        const fetch = await ApiManager(`/quiz-question/find-many-by-quiz-id/${quizId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateManyQuizQuestion = async ({quizId, data}: {quizId: string, data: IFQuizQuestion[]}) => {
    try {

        console.log("data yang ingin dikirim ", data)
        const update = await ApiManager(`/quiz-question/update-many/${quizId}`, {
            method: 'PATCH',
            data: {
                data: data,
            }
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageManyQuizQuestion = async ({quizId, modifiedQuizQuestion}: {quizId: string, modifiedQuizQuestion: QuizQuestionDto[]}) => {
    try {
        const manage = await ApiManager(`/quiz-question/manage-many/${quizId}`, {
            method: "PATCH",
            data: modifiedQuizQuestion
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}