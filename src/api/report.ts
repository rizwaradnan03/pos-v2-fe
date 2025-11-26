import { errorApiFunction } from "@/lib/error"
import { ApiManager, ApiManagerBlob } from "./api-manager"
import { reportDto } from "@/interfaces/dto/report.dto"

const ApiPrefix = '/report'

export const FetchReportFindManyStudentByCourseIdAndTeacherIdAndClassId = async ({classId, courseId}: {classId: string, courseId: string}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/find-many-student-by-course-id-and-teacher-id-and-class-id/${classId}/${courseId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchReportTeacherSummary = async ({data}: {data: reportDto}) => {
    try {
        const fetch = await ApiManager(`${ApiPrefix}/teacher-summary`, {
            method: "POST",
            data: data
        })

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchReportTeacherSummaryToExcel = async ({data}: {data: reportDto}) => {
    try {
        const fetch = await ApiManagerBlob(`${ApiPrefix}/teacher-summary-to-excel`, {
            method: "POST",
            data: data
        })

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchReportTeacherSummaryToPdf = async ({data}: {data: reportDto}) => {
    try {
        const fetch = await ApiManagerBlob(`${ApiPrefix}/teacher-summary-to-pdf`, {
            method: "POST",
            data: data
        })

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}