import { CreateCbtBatch, FetchFindManyCbtBatchByCbtId } from "@/api/cbt-batch"
import { ISCbtBatch } from "@/interfaces/api/cbt-batch-api-interface"
import { createCbtBatchDto } from "@/interfaces/dto/cbt-batch.dto"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Cbt Batch"
export const UseCbtBatch = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISCbtBatch[]>([])
    const [data, setData] = useState<ISCbtBatch | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyCbtBatch()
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

            const fetch = await FetchFindManyCbtBatchByCbtId({cbtId: cbtId})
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

            // const fetch = await FetchFindOneCbtBatch({ id: id })
            // setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: createCbtBatchDto }) => {
        try {
            setIsLoading(true)

            await CreateCbtBatch({ data: data })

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

            // await UpdateCbtBatch({ id: id, data: data })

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

    return { datas, data, isLoading, fetchFindMany, fetchFindManyByCbtId, fetchFindOneById, createData, updateData, deleteData }
}