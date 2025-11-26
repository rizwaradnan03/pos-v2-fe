import { cbtQuizQuestionDto } from "@/interfaces/dto/cbt-quiz-question-dto"
import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const ManageCbtQuizQuestion = async ({cbtQuizId, cbtPackageId, data}: {cbtQuizId: string, cbtPackageId: string, data: cbtQuizQuestionDto[]}) => {
    try {
        const manage = await ApiManager(`/cbt-quiz-question/manage/${cbtQuizId}/${cbtPackageId}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}   

export const FetchFindManyCbtQuizQuestionByCbtQuizIdForManagePurpose = async ({cbtQuizId}: {cbtQuizId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-quiz-question/find-many-by-cbt-quiz-id-for-manage-purpose/${cbtQuizId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}