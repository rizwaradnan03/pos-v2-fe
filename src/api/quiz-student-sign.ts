import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const FetchFindManyQuizStudentSignByQuizId = async ({quizId}: {quizId: string}) => {
    try {
        const fetch = await ApiManager(`/quiz-student-sign/find-many-by-quiz-id/${quizId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyQuizStudentSignByLessonId = async ({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/quiz-student-sign/find-many-by-lesson-id/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneQuizStudentSignById = async ({quizStudentSignId}: {quizStudentSignId: string}) => {
    try {
        const fetch = await ApiManager(`/quiz-student-sign/${quizStudentSignId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneQuizStudentSignQuizzes = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/quiz-student-sign/find-many-quizzes/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}