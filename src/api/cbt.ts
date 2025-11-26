import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { createCbtDto } from "@/interfaces/dto/cbt.dto"

export const FetchFindManyCbtOrderByCreatedAtDesc = async () => {
    try {
        const fetch = await ApiManager(`/cbt/find-many-order-by-created-at-desc`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateCbt = async ({data}: {data: createCbtDto}) => {
    try {
        const create = await ApiManager(`/cbt`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}