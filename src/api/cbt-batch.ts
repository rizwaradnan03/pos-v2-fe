import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { createCbtBatchDto } from "@/interfaces/dto/cbt-batch.dto"

export const FetchFindManyCbtBatchByCbtId = async ({cbtId}: {cbtId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-batch/find-many-by-cbt-id/${cbtId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateCbtBatch = async ({data}: {data: createCbtBatchDto}) => {
    try {
        const create = await ApiManager(`/cbt-batch`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}