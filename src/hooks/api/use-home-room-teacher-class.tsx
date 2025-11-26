import { FetchFindManyHomeRoomTeacherClassForManagePurposeByClassId, FetchFindManyMyHomeRoomTeacherClass, FetchFindOneHomeRoomTeacherClass, ManageHomeRoomTeacherClass } from "@/api/home-room-teacher-class"
import { ISHomeRoomTeacherClass } from "@/interfaces/api/home-room-teacher-class-api-interface"
import { ManageHomeRoomTeacherClassDto } from "@/interfaces/dto/home-room-teacher-class.dto"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY" | "FIND-MANY-MINE"

const purposeType = "Wali Kelas"
export const UseHomeRoomTeacherClass = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISHomeRoomTeacherClass[]>([])
    const [data, setData] = useState<ISHomeRoomTeacherClass | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [manage, setManage] = useState<ManageHomeRoomTeacherClassDto[]>([])

    const changeValue = ({key, value, index}: {key: keyof ManageHomeRoomTeacherClassDto, value: any, index: number}) => {
        setManage((prev) => prev.map((prevVal, indexPrev) => {
            if(indexPrev == index){
                return {...prevVal, [key]: value}
            }

            return prevVal
        }))
    }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyHomeRoomTeacherClass()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyMine = async () => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyMyHomeRoomTeacherClass()
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyForManagePurposeByClassId = async ({classId}: {classId: string}) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyHomeRoomTeacherClassForManagePurposeByClassId({classId: classId})
            setManage(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneById = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneHomeRoomTeacherClass({ id: id })
            setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: any }) => {
        try {
            setIsLoading(true)
            // await CreateHomeRoomTeacherClass({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: any }) => {
        try {
            setIsLoading(true)
            // await UpdateHomeRoomTeacherClass({ id: id, data: data })

            toast.success(`Berhasil Mengubah Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const manageData = async (e: React.FormEvent, { classId }: { classId: string }) => {
        try {
            e.preventDefault()

            setIsLoading(true)
            await ManageHomeRoomTeacherClass({ classId: classId, data: manage })

            toast.success(`Berhasil Mengelola Data ${purposeType}`)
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
        }else if(findManyChoose == "FIND-MANY-MINE"){
            fetchFindManyMine()
        }
    }, [])

    return { datas, data, manage, isLoading, fetchFindMany, fetchFindManyMine, fetchFindManyForManagePurposeByClassId, fetchFindOneById, changeValue, createData, updateData, manageData, deleteData }
}