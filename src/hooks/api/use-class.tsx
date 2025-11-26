import { CreateClass, FetchFindManyClassByAcademicYearId, FetchFindManyClassByCompanySetupIdAndAcademicYearId } from "@/api/class"
import { ISClass } from "@/interfaces/api/class-api-interface"
import { createClassSchema, CreateClassSchemaType, UpdateClassSchemaType } from "@/interfaces/dto/class.dto"
import { WebRefresh } from "@/lib/web"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Kelas"
export const UseClass = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISClass[]>([])
    const [data, setData] = useState<ISClass | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const formCreate = useForm<CreateClassSchemaType>({
        resolver: zodResolver(createClassSchema),
        defaultValues: {
            name: "",
            academicYearId: "",
            companySetupId: "",
            classLevelId: "",
            isActive: true
        }
    })

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyClass()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByAcademicYearId = async ({ academicYearId }: { academicYearId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyClassByAcademicYearId({ academicYearId: academicYearId })
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByCompanySetupIdAndAcademicYearId = async ({ companySetupId, academicYearId }: { companySetupId: string, academicYearId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyClassByCompanySetupIdAndAcademicYearId({ companySetupId: companySetupId, academicYearId: academicYearId })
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

            // const fetch = await FetchFindOneClass({ id: id })
            // setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchAcademicYearIdForCreatePurpose = ({ academicYearId }: { academicYearId: string }) => {
        formCreate.reset({
            academicYearId: academicYearId
        })
    }

    const createData = async ({ data }: { data: CreateClassSchemaType }) => {
        try {
            setIsLoading(true)

            await CreateClass({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: UpdateClassSchemaType }) => {
        try {
            setIsLoading(true)

            // await UpdateClass({ id: id, data: data })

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

    return { datas, data, formCreate, isLoading, fetchFindMany, fetchFindManyByAcademicYearId, fetchAcademicYearIdForCreatePurpose, fetchFindManyByCompanySetupIdAndAcademicYearId, fetchFindOneById, createData, updateData, deleteData }
}