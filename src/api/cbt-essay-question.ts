import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { manageCbtEssayQuestionDto } from "@/interfaces/dto/cbt-essay-question.dto"

export const ManageCbtEssayQuestion = async ({cbtEssayId, cbtPackageId, data}: {cbtEssayId: string, cbtPackageId: string, data: manageCbtEssayQuestionDto[]}) => {
    try {
        const manage = await ApiManager(`/cbt-essay-question/manage/${cbtEssayId}/${cbtPackageId}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyCbtEssayQuestionByCbtEssayId = async ({cbtEssayId}: {cbtEssayId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-essay-question/find-many-by-cbt-essay-id/${cbtEssayId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}