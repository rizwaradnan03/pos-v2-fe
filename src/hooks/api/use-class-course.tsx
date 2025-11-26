import { ManageClassCourse, FetchFindManyClassCourseByCourseId, FetchFindManyClassCourseByStudentIdAndCourseId } from "@/api/class-course"
import { ISClassCourse } from "@/interfaces/api/class-course-api-interface"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Mata Pelajaran Kelas"
export const UseClassCourse = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISClassCourse[]>([])
    const [data, setData] = useState<ISClassCourse | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyClassCourse()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByCourseId = async ({courseId}: {courseId: string}) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyClassCourseByCourseId({courseId: courseId})
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByStudentIdAndCourseId = async ({courseId}: {courseId: string}) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyClassCourseByStudentIdAndCourseId({courseId: courseId})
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

            // const fetch = await FetchFindOneClassCourse({ id: id })
            // setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneByClassId = async ({classId}: {classId: string}) => {
        try {
            setIsLoading(true)
            
            // const fetch = await
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: any }) => {
        try {
            setIsLoading(true)

            // await CreateClassCourse({ data: data })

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

            // await UpdateClassCourse({ id: id, data: data })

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

    return { datas, data, isLoading, fetchFindMany, fetchFindManyByCourseId, fetchFindManyByStudentIdAndCourseId, fetchFindOneById, createData, updateData, deleteData }
}