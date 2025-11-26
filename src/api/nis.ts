import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { PersonalInformationSchemaType } from "@/interfaces/dto/personal-information.dto"

export const CheckValidateNis = async ({data}: {data: PersonalInformationSchemaType}) => {
    try {
        const check = await ApiManager(`/nis/validate`, {
            method: 'POST',
            data: data
        })

        return check.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}