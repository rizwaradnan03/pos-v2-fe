import { CreateQuiz, FetchFindManyQuizByLessonId, FetchFindOneQuiz, UpdateQuiz } from "@/api/quiz"
import { ISQuiz } from "@/interfaces/api/quiz-api-interface"
import { createQuizDto, updateQuizDto } from "@/interfaces/dto/quiz.dto"
import { dateStringDate } from "@/lib/date"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Quiz"
export const UseQuiz = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISQuiz[]>([])
    const [data, setData] = useState<ISQuiz | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [createValue, setCreateValue] = useState<createQuizDto>({ title: "", description: "", lessonId: "", startedAt: dateStringDate(), endedAt: dateStringDate() })
    const [updateValue, setUpdateValue] = useState<updateQuizDto>({ title: "", description: "", lessonId: "", startedAt: dateStringDate(), endedAt: dateStringDate() })

    const changeValue = ({ key, type, value }: { key: keyof createQuizDto | keyof updateQuizDto, type: 'CREATE' | 'UPDATE', value: any }) => {
        if (type == 'CREATE') {
            setCreateValue({ ...createValue, [key]: value })
        } else if (type == 'UPDATE') {
            setUpdateValue({ ...updateValue, [key]: value })
        }
    }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyQuiz()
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

            const fetch = await FetchFindManyQuizByLessonId({ lessonId: lessonId })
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

            const fetch = await FetchFindOneQuiz({ id: id })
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

            const fetch = await FetchFindOneQuiz({ id: id })
            const data = fetch.data
            setUpdateValue({
                title: data.title,
                description: data.description,
                lessonId: data.lessonId,
                startedAt: dateStringDate({ date: data.startedAt }),
                endedAt: dateStringDate({ date: data.endedAt })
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
            await CreateQuiz({ data: createValue })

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
            await UpdateQuiz({ id: id, data: updateValue })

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