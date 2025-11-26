import { CreateAttendance, FetchFindManyAttendanceByLessonId, FetchFindOneAttendanceById, FetchFindOneAttendanceByLessonId, UpdateAttendance } from "@/api/attendance"
import { ISAttendance } from "@/interfaces/api/attendance-api-interface"
import { createAttendanceDto, updateAttendanceDto } from "@/interfaces/dto/attendance.dto"
import { dateStringDate } from "@/lib/date"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Absensi"
export const UseAttendance = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISAttendance[]>([])
    const [data, setData] = useState<ISAttendance | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [createValue, setCreateValue] = useState<createAttendanceDto>({ title: "", isActive: true, lessonId: "", startedAt: dateStringDate(), endedAt: dateStringDate() })
    const [updateValue, setUpdateValue] = useState<updateAttendanceDto>({ title: "", isActive: true, lessonId: "", startedAt: dateStringDate(), endedAt: dateStringDate() })

    const changeValue = ({key, type, value}: {key: keyof createAttendanceDto | keyof updateAttendanceDto, type: 'CREATE' | 'UPDATE', value: any}) => {
        if(type == "CREATE"){
            setCreateValue({...createValue, [key]: value})
        }else if(type == "UPDATE"){
            setUpdateValue({...updateValue, [key]: value})
        }
    }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyAttendance()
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

            const fetch = await FetchFindManyAttendanceByLessonId({lessonId: lessonId})
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneByLessonId = async ({lessonId}: {lessonId: string}) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneAttendanceByLessonId({lessonId: lessonId})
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

            // const fetch = await FetchFindOneAttendance({ id: id })
            // setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneByIdForUpdatePurpose = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneAttendanceById({ id: id })
            setUpdateValue({
                ...fetch.data,
                startedAt: dateStringDate(fetch.data.startedAt),
                endedAt: dateStringDate(fetch.data.endedAt),
            })
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async (e: React.FormEvent) => {
        try {
            e.preventDefault()

            setIsLoading(true)
            await CreateAttendance({ data: createValue })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async (e: React.FormEvent, { id }: { id: string }) => {
        try {
            e.preventDefault()

            setIsLoading(true)
            await UpdateAttendance({ id: id, data: updateValue })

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

    return { datas, data, createValue, updateValue, isLoading, fetchFindMany, fetchFindManyByLessonId, fetchFindOneByLessonId, changeValue, fetchFindOneById, fetchFindOneByIdForUpdatePurpose, createData, updateData, deleteData }
}