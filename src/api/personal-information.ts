import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { PersonalInformationSchemaType } from "@/interfaces/dto/personal-information.dto"

export const CheckByNis = async ({data}: {data: PersonalInformationSchemaType}) => {
    try {
        const fetch = await ApiManager(`/personal-information/check-by-nis`, {
            method: 'POST',
            data: data
        })

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}