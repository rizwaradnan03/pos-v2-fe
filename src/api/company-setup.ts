import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { CreateCompanySetupSchemaType, UpdateCompanySetupSchemaType } from "@/interfaces/dto/company-setup.dto"

const baseUrl = "/company-setup"

export const FetchFindManyCompanySetup = async () => {
    try {
        const fetch = await ApiManager(`${baseUrl}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneCompanySetup = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`${baseUrl}/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateCompanySetup = async ({data}: {data: CreateCompanySetupSchemaType}) => {
    try {
        const create = await ApiManager(`${baseUrl}`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateCompanySetup = async ({id, data}: {id: string, data: UpdateCompanySetupSchemaType}) => {
    try {
        const update = await ApiManager(`${baseUrl}/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}