import { CreateAcademicYear, FetchFindManyAcademicYearOrderByEndedAtDesc, FetchFindOneAcademicYear, UpdateAcademicYear } from "@/api/academic-year"
import { ISAcademicYear } from "@/interfaces/api/academic-year-api-interface"
import { createAcademicYearSchema, CreateAcademicYearSchemaType, updateAcademicYearSchema, UpdateAcademicYearSchemaType } from "@/interfaces/dto/academic-year.dto"
import { WebRefresh } from "@/lib/web"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY" | "FIND-MANY-ORDER-BY-ENDED-AT-DESC"

const purposeType = "Tahun Ajaran"
export const UseAcademicYear = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISAcademicYear[]>([])
    const [data, setData] = useState<ISAcademicYear | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const formCreate = useForm<CreateAcademicYearSchemaType>({
        resolver: zodResolver(createAcademicYearSchema),
        defaultValues: {
          title: "",
          startedAt: new Date(),
          endedAt: new Date()
        }
      })

      const formUpdate = useForm<UpdateAcademicYearSchemaType>({
        resolver: zodResolver(updateAcademicYearSchema),
        defaultValues: {
            title: "",
            startedAt: new Date(),
            endedAt: new Date()
        }
    })

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyAcademicYear()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyOrderByEndedAtDesc = async () => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyAcademicYearOrderByEndedAtDesc()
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

            const fetch = await FetchFindOneAcademicYear({ id: id })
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

            const fetch = await FetchFindOneAcademicYear({ id: id })
            formUpdate.reset({
                title: fetch.data.title,
                startedAt: new Date(fetch.data.startedAt),
                endedAt: new Date(fetch.data.endedAt),
            })
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: CreateAcademicYearSchemaType }) => {
        try {
            setIsLoading(true)

            await CreateAcademicYear({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)

            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: UpdateAcademicYearSchemaType }) => {
        try {
            setIsLoading(true)

            await UpdateAcademicYear({ id: id, data: data })

            toast.success(`Berhasil Mengubah Data ${purposeType}`)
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
            // await DeleteAaa({id: id, data: data})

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
        } else if (findManyChoose == "FIND-MANY-ORDER-BY-ENDED-AT-DESC") {
            fetchFindManyOrderByEndedAtDesc()
        }
    }, [])

    return { datas, data, formCreate, formUpdate, isLoading, fetchFindMany, fetchFindManyOrderByEndedAtDesc, fetchFindOneByIdForUpdatePurpose, fetchFindOneById, createData, updateData, deleteData }
}