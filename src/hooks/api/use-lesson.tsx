import { CreateLesson, FetchFindManyLessonByClasCourseId, FetchFindOneLesson, UpdateLesson } from "@/api/lesson"
import { ISLesson } from "@/interfaces/api/lesson-api-interface"
import { manageLessonDto } from "@/interfaces/dto/lesson.dto"
import { FileModuleInterface } from "@/interfaces/file-interface"
import { fileFetchFileAsBase64FromWebUrl } from "@/lib/base64"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { v4 as uuidv4 } from "uuid"

type findManyChooseType = "FIND-MANY"

const purposeType = "Mata Pelajaran"
export const UseLesson = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISLesson[]>([])
    const [data, setData] = useState<ISLesson | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [createValue, setCreateValue] = useState<manageLessonDto>({ id: uuidv4(), title: "", type: 'CREATE', classCourseId: "", LessonModule: [] })
    const [updateValue, setUpdateValue] = useState<manageLessonDto>({ id: uuidv4(), title: "", type: 'UPDATE', classCourseId: "", LessonModule: [] })

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyLesson()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const changeValue = ({key, type, value}: {key: keyof manageLessonDto, type: 'CREATE' | 'UPDATE', value: any}) => {
        if(type == "CREATE"){
            setCreateValue({...createValue, [key]: value})
        }else if(type == "UPDATE"){
            setUpdateValue({...updateValue, [key]: value})
        }
    }

    const fetchFindManyByClassCourseId = async ({ classCourseId }: { classCourseId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyLessonByClasCourseId({ classCourseId })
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

            const fetch = await FetchFindOneLesson({ id: id })
            setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneByIdForManagePurpose = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneLesson({ id: id })
            if (fetch.data) {
                const data: ISLesson = fetch.data

                console.log("datane : ", data)

                let lessonModules: FileModuleInterface[] = []

                if (data.LessonModule && data.LessonModule.length > 0) {
                    for (let i = 0; i < data.LessonModule.length; i++) {
                        const module = data.LessonModule[i]
                        const fileAsBase64 = await fileFetchFileAsBase64FromWebUrl({ fileUrl: module.file })

                        lessonModules.push({
                            id: module.id,
                            name: module.name,
                            parentId: module.lessonId,
                            file: fileAsBase64 as string,
                            isExisting: true
                        })
                    }
                }

                setUpdateValue({ classCourseId: data.classCourseId, id: data.id, title: data.title ? data.title : "", type: 'UPDATE', LessonModule: lessonModules })
            }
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
            await CreateLesson({ data: createValue })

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
            await UpdateLesson({ id: id, data: updateValue })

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

    return { datas, data, createValue, updateValue, isLoading, fetchFindMany, changeValue, fetchFindManyByClassCourseId, fetchFindOneByIdForManagePurpose, fetchFindOneById, createData, updateData, deleteData }
}