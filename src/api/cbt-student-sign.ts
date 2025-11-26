import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { manageCbtStudentSignDto } from "@/interfaces/dto/cbt-student-sign.dto"
import { manageCbtQuizQuestionDto } from "@/interfaces/dto/cbt-quiz-question.dto"
import { manageCbtEssayQuestionForStudentCbtPurposeDto } from "@/interfaces/dto/cbt-essay-question.dto"

export const FetchFindManyCbtStudentSignByCourseEditionIdForManagePurpose = async ({cbtAssignPackageId}: {cbtAssignPackageId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-student-sign/find-many-by-cbt-assign-package-id-for-manage-purpose/${cbtAssignPackageId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyCbtStudentSignByCbtAssignPackageId = async ({cbtAssignPackageId}: {cbtAssignPackageId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-student-sign/find-many-by-cbt-assign-package-id/${cbtAssignPackageId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneCbtStudentSign = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-student-sign/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageCbtStudentSign = async ({cbtAssignPackageId, data}: {cbtAssignPackageId: string, data: manageCbtStudentSignDto[]}) => {
    try {
        const manage = await ApiManager(`/cbt-student-sign/manage/${cbtAssignPackageId}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchSignedCbtStudentSigns = async () => {
    try {
        const fetch = await ApiManager(`/cbt-student-sign/signed`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchCbtQuizzesByCbtStudentSignId = async ({cbtStudetnSignId}: {cbtStudetnSignId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-student-sign/find-many-quizzes/${cbtStudetnSignId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchCbtEssaysByCbtStudentSignId = async ({cbtStudetnSignId}: {cbtStudetnSignId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-student-sign/find-many-essays/${cbtStudetnSignId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageSignStudentQuiz = async ({id, data}: {id: string, data: manageCbtQuizQuestionDto[]}) => {
    try {
        const manage = await ApiManager(`/cbt-student-sign/sign-student-quiz/${id}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}
export const ManageSignStudentEssay = async ({id, data}: {id: string, data: manageCbtEssayQuestionForStudentCbtPurposeDto[]}) => {

    try {
        const manage = await ApiManager(`/cbt-student-sign/sign-student-essay/${id}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}