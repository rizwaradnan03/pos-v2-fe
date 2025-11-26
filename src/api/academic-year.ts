import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { CreateAcademicYearSchemaType, UpdateAcademicYearSchemaType } from "@/interfaces/dto/academic-year.dto"

export const FetchFindManyAcademicYearByClassCourseIdAndTeacherId = async ({teacherId, classCourseId}: {teacherId: string, classCourseId: string}) => {
    try {
        const fetch = await ApiManager(`/academic-year/find-many-by-teacher-id-and-class-course-id/${teacherId}/${classCourseId}`)

        return fetch.data
    } catch (error: any) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyAcademicYearOrderByEndedAtDesc = async () => {
    try {
        const fetch = await ApiManager(`/academic-year/find-many-order-by-ended-at-desc`)

        return fetch.data
    } catch (error: any) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneAcademicYear = async ({id}: {id: string}) => {
    try {
        const fetch = await ApiManager(`/academic-year/${id}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindOneAcademicYearActive = async () => {
    try {
        const fetch = await ApiManager(`/academic-year/find-one-is-active`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyAcademicYearInActive = async () => {
    try {
        const fetch = await ApiManager(`/academic-year/find-many-inactive`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const CreateAcademicYear = async ({data}: {data: CreateAcademicYearSchemaType}) => {
    try {
        const create = await ApiManager(`/academic-year`, {
            method: 'POST',
            data: data
        })

        return create.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const SwitchAcademicYear = async ({data}: {data: {academicYearId: string}}) => {
    try {
        const update = await ApiManager(`/academic-year/switch-academic-year`, {
            method: 'POST',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const UpdateAcademicYear = async ({id, data}: {id: string, data: UpdateAcademicYearSchemaType}) => {
    try {
        const update = await ApiManager(`/academic-year/${id}`, {
            method: 'PATCH',
            data: data
        })

        return update.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}
