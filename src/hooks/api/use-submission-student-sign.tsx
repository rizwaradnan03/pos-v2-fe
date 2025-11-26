import { FetchFindManySubmissionStudentSignByLessonId, FetchFindManySubmissionStudentSignBySubmissionId, FetchFindOneSubmissionStudentSign, UpdateSubmissionStudentSign } from "@/api/submission-student-sign"
import { ISSubmissionStudentSign } from "@/interfaces/api/submission-student-sign-api-interface"
import { submissionStudentSignUpdateSchema} from "@/interfaces/dto/submission-student-sign.dto"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Tugas Murid"
export const UseSubmissionStudentSign = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISSubmissionStudentSign[]>([])
    const [data, setData] = useState<ISSubmissionStudentSign | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [updateValue, setUpdateValue] = useState<submissionStudentSignUpdateSchema>({
        submissionId: "",
        studentId: "",
        isDone: false
    })

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManySubmissionStudentSign()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByLessonId = async ({lessonId}: {lessonId: string}) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManySubmissionStudentSignByLessonId({lessonId: lessonId})
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyBySubmissionId = async ({submissionId}: {submissionId: string}) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManySubmissionStudentSignBySubmissionId({submissionId: submissionId})
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneById = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneSubmissionStudentSign({ id: id })
            setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneByIdForUpdatePurpose = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneSubmissionStudentSign({ id: id })
            setUpdateValue(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: submissionStudentSignUpdateSchema }) => {
        try {
            setIsLoading(true)
            await UpdateSubmissionStudentSign({ id: id, data: data })

            toast.success(`Berhasil Mengubah Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const deleteData = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)
            console.log(id)
            // await DeleteCom({id: id, data: data})

            toast.success(`Berhasil Menghapus Data ${purposeType}`)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        if (findManyChoose == "FIND-MANY") {
            fetchFindMany()
        }
    }, [])

    return { datas, data, updateValue, isLoading, fetchFindMany, fetchFindOneById, fetchFindOneByIdForUpdatePurpose, fetchFindManyByLessonId, fetchFindManyBySubmissionId, updateData, deleteData }
}