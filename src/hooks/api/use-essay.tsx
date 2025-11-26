import { CreateEssay, FetchFindManyEssayByLessonId, FetchFindOneEssay, UpdateEssay } from "@/api/essay"
import { ISEssay } from "@/interfaces/api/essay-api-interface"
import { createEssayDto, updateEssayDto } from "@/interfaces/dto/essay.dto"
import { dateStringDate } from "@/lib/date"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Essay"
export const UseEssay = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISEssay[]>([])
    const [data, setData] = useState<ISEssay | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [createValue, setCreateValue] = useState<createEssayDto>({ title: "", description: "", lessonId: "", startedAt: dateStringDate(), endedAt: dateStringDate(), isAiCheck: false, isRepeatable: false })
    const [updateValue, setUpdateValue] = useState<updateEssayDto>({ title: "", description: "", lessonId: "", startedAt: dateStringDate(), endedAt: dateStringDate(), isAiCheck: false, isRepeatable: false })

    const changeValue = ({ key, type, value }: { key: keyof createEssayDto | keyof updateEssayDto, type: 'CREATE' | 'UPDATE', value: any }) => {
        if (type == 'CREATE') {
            setCreateValue({ ...createValue, [key]: value })
        } else if (type == 'UPDATE') {
            setUpdateValue({ ...updateValue, [key]: value })
        }
    }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyEssay()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByLessonId = async ({ lessonId }: { lessonId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyEssayByLessonId({ lessonId: lessonId })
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

            const fetch = await FetchFindOneEssay({ id: id })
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

            const fetch = await FetchFindOneEssay({ id: id })
            const data: ISEssay = fetch.data
            setUpdateValue({
                title: data.title,
                description: data.description ? data.description : "",
                lessonId: data.lessonId,
                startedAt: dateStringDate({ date: data.startedAt }),
                endedAt: dateStringDate({ date: data.endedAt }),
                isAiCheck: data.isAiCheck,
                isRepeatable: data.isRepeatable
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
            await CreateEssay({ data: createValue })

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
            await UpdateEssay({ id: id, data: updateValue })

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

    return { datas, data, createValue, updateValue, isLoading, fetchFindMany, changeValue, fetchFindManyByLessonId, fetchFindOneById, fetchFindOneByIdForUpdatePurpose, createData, updateData, deleteData }
}