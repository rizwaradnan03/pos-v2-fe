import { CreateSubmission, FetchFindManySubmissionByLessonId, UpdateSubmission, FetchFindOneSubmission } from "@/api/submission"
import { ISSubmission } from "@/interfaces/api/submission-api-interface"
import { createSubmissionDto, updateSubmissionDto } from "@/interfaces/dto/submission.dto"
import { FileModuleInterface } from "@/interfaces/file-interface"
import { fileFetchFileAsBase64FromWebUrl } from "@/lib/base64"
import { dateStringDate } from "@/lib/date"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import {v4 as uuidv4} from "uuid"

type findManyChooseType = "FIND-MANY"

const purposeType = "Tugas"
export const UseSubmission = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISSubmission[]>([])
    const [data, setData] = useState<ISSubmission | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [createValue, setCreateValue] = useState<createSubmissionDto>({title: "", lessonId: "", description: "", id: uuidv4(), dueDate: dateStringDate(), SubmissionModule: [] })
    const [updateValue, setUpdateValue] = useState<updateSubmissionDto>({title: "", lessonId: "", description: "", id: uuidv4(), dueDate: dateStringDate(), SubmissionModule: [] })

    const changeValue = ({key, type, value}: {key: keyof createSubmissionDto | keyof updateSubmissionDto, type: 'CREATE' | 'UPDATE', value: any}) => {
        if(type == "CREATE"){
            setCreateValue({...createValue, [key]: value})
        }else if(type == "UPDATE"){
            setUpdateValue({...updateValue, [key]: value})
        }
    }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManySubmission()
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

            const fetch = await FetchFindManySubmissionByLessonId({lessonId: lessonId})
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

            // const fetch = await FetchFindOneSubmissionByLessonId({lessonId: lessonId})
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneById = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneSubmission({ id: id })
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

            const fetch = await FetchFindOneSubmission({ id: id })
            const data: ISSubmission = fetch.data

            let submissionModule: FileModuleInterface[] = []
            
                  if (data.SubmissionModule && data.SubmissionModule.length > 0) {
                    for (let i = 0; i < data.SubmissionModule.length; i++) {
                      const module = data.SubmissionModule[i]
                      const fileAsBase64 = await fileFetchFileAsBase64FromWebUrl({ fileUrl: module.file })
            
                      submissionModule.push({
                        id: module.id,
                        name: module.name,
                        parentId: module.submissionId,
                        file: fileAsBase64 as string,
                        isExisting: true
                      })
                    }
                  }
            
                  setUpdateValue({
                    id: data.id,
                    title: data.title,
                    description: data.description || "",
                    dueDate: dateStringDate({ date: data.dueDate }),
                    lessonId: data.lessonId,
                    SubmissionModule: submissionModule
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
            await CreateSubmission({ data: createValue })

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
            await UpdateSubmission({ id: id, data: updateValue })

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