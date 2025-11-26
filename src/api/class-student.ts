import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { manageClassStudentDto } from "@/interfaces/dto/class-student.dto"

export const FetchFindManyClassStudentIsActiveAndForManagePurpose = async ({classId}: {classId: string}) => {
    try {
        const fetch = await ApiManager(`/class-student/find-many-is-active-and-for-manage-purpose/${classId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageClassStudent = async ({classId, data}: {classId: string, data: manageClassStudentDto[]}) => {
    try {
        const manage = await ApiManager(`/class-student/manage/${classId}`, {
            method: "PATCH",
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}