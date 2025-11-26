import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { CourseEditionSchemaType, manageCourseEditionAsAdminDto } from "@/interfaces/dto/course-edition.dto"

export const FetchFindManyCourseEditionIsActive = async ({isActive}: {isActive: 'true' | 'false'}) => {
    try {
        const fetch = await ApiManager(`/course-edition/find-many-by-is-active/${isActive}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndCompanySetupId = async ({academicYearId, classLevelId, companySetupId}: {academicYearId: string, classLevelId: string, companySetupId: string}) => {
    try {
        const fetch = await ApiManager(`/course-edition/find-many-by-academic-year-id-and-class-level-id-and-company-setup-id/${academicYearId}/${classLevelId}/${companySetupId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndCompanySetupIdForManagePurpose = async ({academicYearId, classLevelId, companySetupId}: {academicYearId: string, classLevelId: string, companySetupId: string}) => {
    try {
        const fetch = await ApiManager(`/course-edition/find-many-by-academic-year-id-and-class-level-id-and-company-setup-id-for-manage-purpose/${academicYearId}/${classLevelId}/${companySetupId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateCourseEdition = async ({data}: {data: CourseEditionSchemaType}) => {
    try {
        const create = await ApiManager(`/course-edition`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndClassId = async ({academicYearId, classLevelId, classId}: {academicYearId: string, classLevelId: string, classId: string}) => {
    try {
        const fetch = await ApiManager(`/course-edition/find-many-by-academic-year-id-and-class-level-id-and-class-id/${academicYearId}/${classLevelId}/${classId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageManyCourseEditionAsAdmin = async ({academicYearId, classLevelId, companySetupId, data}: {academicYearId: string, classLevelId: string, companySetupId: string, data: manageCourseEditionAsAdminDto[]}) => {
    try {
        const manage = await ApiManager(`/course-edition/manage-many-course-edition-as-admin/${academicYearId}/${classLevelId}/${companySetupId}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}