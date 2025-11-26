import { CreateSubmissionAnswer, FetchFindManySubmissionAnswerBySubmissionId, FetchFindOneSubmissionAnswerBySubmissionStudentSignId, ManageSubmissionAnswer, FetchFindOneSubmissionAnswer, UpdateSubmissionAnswer } from "@/api/submission-answer"
import { ISSubmissionAnswer } from "@/interfaces/api/submission-answer-api-interface"
import { manageSubmissionStudentAnswerDto, SubmissionAnswerUpdateSchemaType, submissionAnswerUpdateSchema } from "@/interfaces/dto/submission-answer.dto"
import { FileModuleInterface } from "@/interfaces/file-interface"
import { fileFetchFileAsBase64FromWebUrl } from "@/lib/base64"
import { WebRefresh } from "@/lib/web"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { v4 as uuidv4 } from "uuid"

type findManyChooseType = "FIND-MANY"

const purposeType = "Jawaban Tugas"
export const UseSubmissionAnswer = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISSubmissionAnswer[]>([])
    const [data, setData] = useState<ISSubmissionAnswer | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [manageValue, setManageValue] = useState<manageSubmissionStudentAnswerDto>({
        id: uuidv4(),
        SubmissionAnswerModule: [],
        submissionStudentSignId: "",
        optionalAnswer: ""
    })

    const formUpdate = useForm<SubmissionAnswerUpdateSchemaType>({
        resolver: zodResolver(submissionAnswerUpdateSchema),
        defaultValues: {
            score: 0,
            feedBack: ""
        }
    })

    const changeManageValue = ({ key, value }: { key: keyof manageSubmissionStudentAnswerDto, value: any }) => {
        setManageValue({ ...manageValue, [key]: value })
    }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManySubmissionAnswer()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyBySubmissionId = async ({ submissionId }: { submissionId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManySubmissionAnswerBySubmissionId({ submissionId: submissionId })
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

            const fetch = await FetchFindOneSubmissionAnswer({ id: id })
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

            const fetch = await FetchFindOneSubmissionAnswer({ id: id })
            formUpdate.reset({
                ...fetch.data
            })
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneByIdForManagePurpose = async ({ submissionStudentSignId }: { submissionStudentSignId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneSubmissionAnswerBySubmissionStudentSignId({ submissionStudentSignId: submissionStudentSignId })
            const data = fetch.data
            if (data) {
                let submissionAnswerModule: FileModuleInterface[] = []

                if (data.SubmissionAnswerModule && data.SubmissionAnswerModule.length > 0) {
                    for (let i = 0; i < data.SubmissionAnswerModule.length; i++) {
                        const module = data.SubmissionAnswerModule[i]
                        const fileAsBase64 = await fileFetchFileAsBase64FromWebUrl({ fileUrl: module.file })

                        submissionAnswerModule.push({
                            id: module.id,
                            name: module.name,
                            parentId: module.submissionAnswerId,
                            file: fileAsBase64 as string,
                            isExisting: true
                        })
                    }
                }

                setManageValue({
                    id: data.id,
                    optionalAnswer: data.optionalAnswer ? data.optionalAnswer : "",
                    submissionStudentSignId: data.submissionStudentSignId,
                    SubmissionAnswerModule: submissionAnswerModule ? submissionAnswerModule : []
                })
            }

        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: any }) => {
        try {
            setIsLoading(true)
            await CreateSubmissionAnswer({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const manageData = async (e: React.FormEvent) => {
        try {
            e.preventDefault()

            setIsLoading(true)
            await ManageSubmissionAnswer({ data: manageValue })

            toast.success(`Berhasil Mengumpulkan Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: SubmissionAnswerUpdateSchemaType }) => {
        try {
            setIsLoading(true)
            await UpdateSubmissionAnswer({ id: id, data: data })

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

    return { datas, data, manageValue, formUpdate, isLoading, fetchFindMany, fetchFindManyBySubmissionId, changeManageValue, fetchFindOneById, fetchFindOneByIdForUpdatePurpose, fetchFindOneByIdForManagePurpose, createData, updateData, manageData, deleteData }
}