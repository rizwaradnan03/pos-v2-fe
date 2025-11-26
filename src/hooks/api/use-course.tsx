import { CreateCourse, FetchFindManyCourse, FetchFindOneCourse, UpdateCourse } from "@/api/course"
import { ISCourse } from "@/interfaces/api/course-api-interface"
import { createCourseSchema, CreateCourseSchemaType, updateCourseSchema, UpdateCourseSchemaType } from "@/interfaces/dto/course.dto"
import { WebRefresh } from "@/lib/web"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Mata Pelajaran"
export const UseCourse = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISCourse[]>([])
    const [data, setData] = useState<ISCourse | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const formCreate = useForm<CreateCourseSchemaType>({
        resolver: zodResolver(createCourseSchema),
        defaultValues: {
            name: "",
            isActive: true
        }
    })

    const formUpdate = useForm<UpdateCourseSchemaType>({
        resolver: zodResolver(updateCourseSchema),
        defaultValues: {
            name: "",
            isActive: true
        }
    })

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyCourse()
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

            const fetch = await FetchFindOneCourse({ id: id })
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

            const fetch = await FetchFindOneCourse({ id: id })
            formUpdate.reset({
                name: fetch.data.name,
                isActive: fetch.data.isActive,
            })
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: CreateCourseSchemaType }) => {
        try {
            setIsLoading(true)
            await CreateCourse({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: UpdateCourseSchemaType }) => {
        try {
            setIsLoading(true)
            await UpdateCourse({ id: id, data: data })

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

    return { datas, data, formCreate, formUpdate, isLoading, fetchFindMany, fetchFindOneById, fetchFindOneByIdForUpdatePurpose, createData, updateData, deleteData }
}