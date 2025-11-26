import { CreateCbt, FetchFindManyCbtOrderByCreatedAtDesc } from "@/api/cbt"
import { ISCbt } from "@/interfaces/api/cbt-api-interface"
import { createCbtDto } from "@/interfaces/dto/cbt.dto"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY" | "FIND-MANY-ORDER-BY-CREATED-AT-DESC"

const purposeType = "Computer Based Test"
export const UseCbt = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISCbt[]>([])
    const [data, setData] = useState<ISCbt | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyCbt()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyOrderByCreatedAtDesc = async () => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyCbtOrderByCreatedAtDesc()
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

            // const fetch = await FetchFindOneCbt({ id: id })
            // setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: createCbtDto }) => {
        try {
            setIsLoading(true)

            await CreateCbt({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    // const updateData = async ({ id, data }: { id: string, data: CbtSchemaType }) => {
    //     try {
    //         setIsLoading(true)

    //         await UpdateCbt({ id: id, data: data })

    //         toast.success(`Berhasil Mengubah Data ${purposeType}`)
    //     } catch (error: any) {
    //         toast.error(error)
    //     } finally {
    //         setIsLoading(false)
    //     }
    // }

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
        }else if(findManyChoose == "FIND-MANY-ORDER-BY-CREATED-AT-DESC"){
            fetchFindManyOrderByCreatedAtDesc()
        }
    }, [])

    return { datas, data, isLoading, fetchFindMany, fetchFindOneById, fetchFindManyOrderByCreatedAtDesc, createData, deleteData }
}