import { errorApiFunction } from "@/lib/error";
import { ApiManager } from "./api-manager";
import { createQuizDto, updateQuizDto } from "@/interfaces/dto/quiz.dto";

export const CreateQuiz = async ({data}: {data: createQuizDto}) => {
    try {
        const create = await ApiManager('/quiz', {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateQuiz = async ({id, data}: {id: string, data: updateQuizDto}) => {
    try {
        const create = await ApiManager(`/quiz/${id}`, {
            method: 'PATCH',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyQuizByLessonId = async ({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/quiz/find-many-by-lesson-id/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneQuiz = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/quiz/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}