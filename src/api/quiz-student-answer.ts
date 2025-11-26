import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { manageQuizStudentAnswerStudentDto, quizStudentAnswerUpdateSchema } from "@/interfaces/dto/quiz-student-answer.dto"

export const UpdateManyQuizStudentAnswer = async ({data}: {data: quizStudentAnswerUpdateSchema[]}) => {
    try {
        const update = await ApiManager(`/quiz-student-answer/update-many`, {
            method: 'POST',
            data: data
        })

        return update
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageManyQuizStudentAnswer = async ({quizStudentSignId, data}: {quizStudentSignId: string, data: manageQuizStudentAnswerStudentDto[]}) => {
    try {
        const manage = await ApiManager(`/quiz-student-answer/manage-many/${quizStudentSignId}`, {
            method: 'PATCH',
            data: data
        })

        return manage
    } catch (error) {
        errorApiFunction({error: error})
    }
}