import { CreateClassLevel, FetchFindManyClassLevel, FetchFindOneClassLevel, UpdateClassLevel } from "@/api/class-level"
import { ISClassLevel } from "@/interfaces/api/class-level-api-interface"
import { createClassLevelSchema, CreateClassLevelSchemaType, UpdateClassLevelSchemaType } from "@/interfaces/dto/class-level.dto"
import { WebRefresh } from "@/lib/web"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Tingkat Kelas"
export const UseClassLevel = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISClassLevel[]>([])
    const [data, setData] = useState<ISClassLevel | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const formCreate = useForm<CreateClassLevelSchemaType>({
        resolver: zodResolver(createClassLevelSchema),
        defaultValues: {
            title: "",
        }
    })

    const formUpdate = useForm<CreateClassLevelSchemaType>({
        resolver: zodResolver(createClassLevelSchema),
        defaultValues: {
            title: "",
        }
    })

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyClassLevel()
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

            const fetch = await FetchFindOneClassLevel({ id: id })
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

            const fetch = await FetchFindOneClassLevel({ id: id })
            formUpdate.reset({
                title: fetch.data.title
            })
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: CreateClassLevelSchemaType }) => {
        try {
            setIsLoading(true)

            await CreateClassLevel({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: UpdateClassLevelSchemaType }) => {
        try {
            setIsLoading(true)

            await UpdateClassLevel({ id: id, data: data })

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