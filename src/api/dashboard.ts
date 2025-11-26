import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

const endPointUrl = "/dashboard"

export const FetchFindManyActiveStudents = async () => {
    try {
        const fetch = await ApiManager(`${endPointUrl}/find-many-active-students`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyActiveTeachers = async () => {
    try {
        const fetch = await ApiManager(`${endPointUrl}/find-many-active-teachers`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchDashboardStudent = async () => {
    try {
        const fetch = await ApiManager(`${endPointUrl}/dashboard-student/find-many-unfinished`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}