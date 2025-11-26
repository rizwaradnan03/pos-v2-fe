import { CreateCbtPackage, FetchFindManyCbtPackageByCbtId, FetchFindManyCbtPackageByCbtIdAndTeacherId} from "@/api/cbt-package"
import { ISCbtPackage } from "@/interfaces/api/cbt-package-api-interface"
import { createCbtPackageDto } from "@/interfaces/dto/cbt-package.dto"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Paket Cbt"
export const UseCbtPackage = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISCbtPackage[]>([])
    const [data, setData] = useState<ISCbtPackage | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyCbtPackage()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByCbtId = async ({cbtId}: {cbtId: string}) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyCbtPackageByCbtId({cbtId: cbtId})
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByCbtIdAndTeacherId = async ({cbtId}: {cbtId: string}) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyCbtPackageByCbtIdAndTeacherId({cbtId: cbtId})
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

            // const fetch = await FetchFindOneCbtPackage({ id: id })
            // setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: createCbtPackageDto }) => {
        try {
            setIsLoading(true)

            await CreateCbtPackage({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: any }) => {
        try {
            setIsLoading(true)

            // await UpdateCbtPackage({ id: id, data: data })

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

    return { datas, data, isLoading, fetchFindMany, fetchFindManyByCbtId, fetchFindManyByCbtIdAndTeacherId, fetchFindOneById, createData, updateData, deleteData }
}