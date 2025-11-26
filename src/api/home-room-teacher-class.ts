import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { ManageHomeRoomTeacherClassDto } from "@/interfaces/dto/home-room-teacher-class.dto"

const baseUrl = "/home-room-teacher-class"

export const FetchFindManyMyHomeRoomTeacherClass = async () => {
    try {
        const fetch = await ApiManager(`${baseUrl}/find-mine`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneHomeRoomTeacherClass= async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`${baseUrl}/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}


export const FetchFindOneHomeRoomTeacherByClassId = async ({classId}: {classId: string}) => {
    try {
        const fetch = await ApiManager(`${baseUrl}/find-one-by-class-id/${classId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyHomeRoomTeacherClassForManagePurposeByClassId = async ({classId}: {classId: string}) => {
    try {
        const fetch = await ApiManager(`${baseUrl}/find-many-for-manage-purpose-by-class-id/${classId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageHomeRoomTeacherClass = async ({classId, data}: {classId: string, data: ManageHomeRoomTeacherClassDto[]}) => {
    try {
        const manage = await ApiManager(`${baseUrl}/manage/${classId}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}