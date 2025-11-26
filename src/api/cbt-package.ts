import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { createCbtPackageDto } from "@/interfaces/dto/cbt-package.dto"

export const FetchFindManyCbtPackageByCbtId = async ({cbtId}: {cbtId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-package/find-many-by-cbt-id/${cbtId}`)
        
        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyCbtPackageByCbtIdAndTeacherId = async ({cbtId}: {cbtId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-package/find-many-by-cbt-id-and-teacher-id/${cbtId}`)
        
        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateCbtPackage = async ({data}: {data: createCbtPackageDto}) => {
    try {
        const create = await ApiManager(`/cbt-package`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}