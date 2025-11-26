import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const FetchFindOneCbtEssay = async({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-essay/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}