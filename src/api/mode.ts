import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const FetchMode = async () => {
    try {
        const fetch = await ApiManager(`/mode/fetch-mode`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateMode = async () => {
    try {
        const update = await ApiManager(`/mode/change-mode`)

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}