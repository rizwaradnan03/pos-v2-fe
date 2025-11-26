import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { CreateClassSchemaType } from "@/interfaces/dto/class.dto"

const ApiPrefix = "/class"

export const FetchFindManyClassByCourseIdAndTeacherId = async ({courseId}: {courseId: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-many-by-course-id-and-teacher-id/${courseId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyClassByCompanySetupIdAndAcademicYearId = async ({companySetupId, academicYearId}: {companySetupId: string, academicYearId: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-many-by-company-setup-id-and-academic-year-id/${companySetupId}/${academicYearId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyClassByAcademicYearId = async ({academicYearId}: {academicYearId: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-many-by-academic-year-id/${academicYearId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateClass = async ({data}: {data: CreateClassSchemaType}) => {
    try {
        const create = await ApiManager(`${ApiPrefix}`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}